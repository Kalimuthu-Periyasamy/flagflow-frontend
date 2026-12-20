import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom as read } from 'rxjs';
import { Flag, Draft, Audit } from '../models/flag';

@Injectable({providedIn: 'root'})
export class Api {
  private http = inject(HttpClient);
  private url = '/api/v1/features';

  list() { return read(this.http.get<Flag[]>(this.url)); }
  history(id?: number) {
    return read(this.http.get<Audit[]>(this.url + (id ? '/' + id : '') + '/history'));
  }
  save(d: Draft) {
    const body = {featureName:d.featureName.trim(), featureKey:d.featureKey,
      enabled:d.enabled, description:d.description, version:d.version};
    return read(d.id ? this.http.put<Flag>(this.url+'/'+d.id, body) : this.http.post<Flag>(this.url,body));
  }
  toggle(f: Flag) {
    return read(this.http.patch<Flag>(this.url+'/'+f.id+'/status', {enabled:!f.enabled,version:f.version}));
  }
  remove(f: Flag) {
    return read(this.http.delete(this.url+'/'+f.id+'?version='+f.version));
  }
  evaluate(f: Flag) {
    return read(this.http.get<Pick<Flag,'enabled'>>(this.url+'/evaluate/'+f.featureKey));
  }
  cache() {
    return read(this.http.get<{hits:number; misses:number; size:number}>(this.url+'/cache'));
  }
}
