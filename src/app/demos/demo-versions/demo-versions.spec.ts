import { provideRouter } from '@angular/router';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DemoVersions } from './demo-versions';

describe('DemoVersions', () => {
  let component: DemoVersions;
  let fixture: ComponentFixture<DemoVersions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoVersions],
      providers: [
        provideRouter([]),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoVersions);
    fixture.componentRef.setInput('demoId', 'abc');
    component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne('http://localhost:3000/api/demos/abc/versions').flush([]);
    await fixture.whenStable();
    http.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
