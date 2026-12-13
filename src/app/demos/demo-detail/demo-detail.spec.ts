import { provideRouter, ActivatedRoute, convertToParamMap } from '@angular/router';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DemoDetail } from './demo-detail';

describe('DemoDetail', () => {
  let component: DemoDetail;
  let fixture: ComponentFixture<DemoDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoDetail],
      providers: [
        provideRouter([]),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id: 'abc' }) } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoDetail);
    component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne('http://localhost:3000/api/demos/abc').flush({ _id: 'abc', title: 'First take', description: 'Live' });
    fixture.detectChanges();
    http.expectOne('http://localhost:3000/api/demos/abc/versions').flush([]);
    await fixture.whenStable();
    http.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
