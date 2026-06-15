import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PremiumScheduleAdmin } from './premium-schedule-admin';

describe('PremiumScheduleAdmin', () => {
  let component: PremiumScheduleAdmin;
  let fixture: ComponentFixture<PremiumScheduleAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PremiumScheduleAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PremiumScheduleAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
