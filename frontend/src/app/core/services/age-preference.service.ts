import { Injectable } from '@angular/core';
import { BehaviorSubject, defer, Observable, of } from 'rxjs';
import { ChildAge, isChildAge } from '../models/child-age';

const key = 'pamaplay.child-age';

function readAge(): ChildAge | null {
  try {
    const age = Number(localStorage.getItem(key));
    return isChildAge(age) ? age : null;
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class AgePreferenceService {
  private readonly age = new BehaviorSubject<ChildAge | null>(readAge());

  getSelectedAge(): Observable<ChildAge | null> {
    return this.age.asObservable();
  }

  setSelectedAge(age: ChildAge): Observable<void> {
    return defer(() => {
      localStorage.setItem(key, String(age));
      this.age.next(age);
      return of(undefined);
    });
  }
}
