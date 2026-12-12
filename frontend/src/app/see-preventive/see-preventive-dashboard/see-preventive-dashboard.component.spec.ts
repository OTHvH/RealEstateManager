import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeePreventiveDashboardComponent } from './see-preventive-dashboard.component';

describe('SeePreventiveDashboardComponent', () => {
  let component: SeePreventiveDashboardComponent;
  let fixture: ComponentFixture<SeePreventiveDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeePreventiveDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SeePreventiveDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
