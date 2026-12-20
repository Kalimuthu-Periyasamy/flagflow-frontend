import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Api } from '../../core/api';
import { Flag, Audit, Draft } from '../../models/flag';

@Component({
  selector:'app-root', imports:[FormsModule,DatePipe,MatSlideToggleModule],
  templateUrl:'./dashboard.html'
})
export class Dashboard {
  private api = inject(Api);
  flags = signal<Flag[]>([]);
  events = signal<Audit[]>([]);
  cache = signal({hits:0,misses:0,size:0});
  busy = signal(false);
  error = signal('');
  message = signal('');
  query = '';
  status = 'All';
  page = 0;
  section = signal('Feature flags');
  draft: Draft = this.blank();
  deleting?: Flag;
  private timer?: number;

  constructor() { void this.run(() => this.refresh()); }
  blank(): Draft { return {featureKey:'',featureName:'',description:'',enabled:false}; }
  get active() { return this.flags().filter(f=>f.enabled).length; }
  get filtered() {
    return this.flags().filter(f => (this.status==='All' || f.enabled===(this.status==='Enabled'))
      && (f.featureName+' '+f.featureKey).toLowerCase().includes(this.query.trim().toLowerCase()));
  }
  async refresh() {
    const [flags,cache] = await Promise.all([this.api.list(),this.api.cache()]);
    this.flags.set(flags);
    this.cache.set(cache);
    this.page = Math.min(this.page,Math.max(0,Math.ceil(this.filtered.length/8)-1));
  }
  async run(task:()=>Promise<unknown>) {
    if(this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    try { await task(); }
    catch(e:any) {
      this.error.set(e.error?.detail || (e.status===409 ? 'Refresh and retry this change.' :
        'Request failed. Check that the API and database are running.'));
      try { await this.refresh(); } catch {}
    } finally { this.busy.set(false); }
  }
  notify(text:string) {
    this.message.set(text);
    clearTimeout(this.timer);
    this.timer = window.setTimeout(()=>this.message.set(''),4000);
  }
  open(dialog:HTMLDialogElement, flag?:Flag) {
    this.error.set('');
    this.draft = flag ? {...flag} : this.blank();
    dialog.showModal();
  }
  save(dialog:HTMLDialogElement) {
    this.run(async()=>{
      await this.api.save(this.draft);
      dialog.close();
      this.query=''; this.status='All'; this.page=0;
      await this.refresh();
      this.notify('Feature saved');
    });
  }
  toggle(f:Flag) {
    this.run(async()=>{
      const updated = await this.api.toggle(f);
      await this.refresh();
      this.notify(f.featureName + (updated.enabled?' enabled':' disabled'));
    });
  }
  remove(dialog:HTMLDialogElement) {
    this.run(async()=>{
      await this.api.remove(this.deleting!);
      dialog.close();
      await this.refresh();
      this.notify('Flag deleted. History retained.');
    });
  }
  evaluate(f:Flag) {
    this.run(async()=>{
      const result = await this.api.evaluate(f);
      this.cache.set(await this.api.cache());
      this.notify(f.featureKey + (result.enabled?' → Enabled':' → Disabled'));
    });
  }
  navigate(section:string,flag?:Flag) {
    this.run(async()=>{
      if(section==='Activity') this.events.set(await this.api.history(flag?.id));
      else await this.refresh();
      this.section.set(flag ? 'Activity · '+flag.featureKey : section);
    });
  }
}
