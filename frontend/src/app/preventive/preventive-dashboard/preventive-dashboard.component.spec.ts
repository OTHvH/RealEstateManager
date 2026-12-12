import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PreventiveDashboardComponent } from './preventive-dashboard.component';

describe('PreventiveDashboardComponent', () => {
  let component: PreventiveDashboardComponent;
  let fixture: ComponentFixture<PreventiveDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreventiveDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreventiveDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
