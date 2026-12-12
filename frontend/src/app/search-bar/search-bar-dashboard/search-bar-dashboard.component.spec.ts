import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBarDashboardComponent } from './search-bar-dashboard.component';

describe('SearchBarDashboardComponent', () => {
  let component: SearchBarDashboardComponent;
  let fixture: ComponentFixture<SearchBarDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchBarDashboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

