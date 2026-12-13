import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { VersionService } from './version';

describe('VersionService', () => {
  it('uploads the recording and change note together', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const service = TestBed.inject(VersionService);
    const http = TestBed.inject(HttpTestingController);

    const audio = new File(['sample'], 'take.mp3', { type: 'audio/mpeg' });
    service.addVersion('abc', audio, 'New chorus').subscribe();
    const req = http.expectOne({ method: 'POST', url: 'http://localhost:3000/api/demos/abc/versions' });
    expect(req.request.body.get('audio').name).toBe('take.mp3');
    expect(req.request.body.get('changeNote')).toBe('New chorus');
    req.flush({ versionNumber: 2 });
    http.verify();
  });
});
