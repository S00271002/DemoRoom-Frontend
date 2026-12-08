import { Version } from '../models/version';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class VersionService {

    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:3000/api/demos';


    getVersion(demoId: string, versionId: string) {
        return this.http.get<Version>(`${this.baseUrl}/${demoId}/versions/${versionId}`);
    }

    getVersions(demoId: string) {
        return this.http.get<Version[]>(`${this.baseUrl}/${demoId}/versions`);
    }

    getAudioUrl(demoId: string, versionNumber: number): string {
        return `${this.baseUrl}/${demoId}/versions/${versionNumber}/audio`;
    }

    addVersion(demoId: string, audio: File, changeNote: string) {
        const formData = new FormData();
        formData.append('audio', audio);
        formData.append('changeNote', changeNote);

        return this.http.post<Version>(`${this.baseUrl}/${demoId}/versions`, formData);
    }

   


    



}
