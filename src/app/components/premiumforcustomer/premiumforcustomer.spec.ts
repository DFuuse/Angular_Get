import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Premiumforcustomer } from './premiumforcustomer';

describe('Premiumforcustomer', () => {
  let component: Premiumforcustomer;
  let fixture: ComponentFixture<Premiumforcustomer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Premiumforcustomer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Premiumforcustomer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
