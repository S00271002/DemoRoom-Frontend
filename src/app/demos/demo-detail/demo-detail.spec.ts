import { provideRouter, ActivatedRoute, convertToParamMap } from '@angular/router';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DemoDetail } from './demo-detail';
import { vi } from 'vitest';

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

  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.inject(HttpTestingController).verify();
  });

  it('keeps the demo without sending a request when cancelled', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    component.deleteDemo();
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining('First take'));
    expect(component.demo()?.title).toBe('First take');
    expect(component.saving()).toBe(false);
  });

  it('deletes the demo after confirmation', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    vi.spyOn(component.router, 'navigate').mockResolvedValue(true);
    component.deleteDemo();
    TestBed.inject(HttpTestingController)
      .expectOne({ method: 'DELETE', url: 'http://localhost:3000/api/demos/abc' })
      .flush(null, { status: 204, statusText: 'No Content' });
    expect(component.demo()).toBeNull();
    expect(component.router.navigate).toHaveBeenCalledWith(['/']);
  });
});
