import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestorsManagerComponent } from './investors-manager.component';

describe('InvestorsManagerComponent', () => {
  let component: InvestorsManagerComponent;
  let fixture: ComponentFixture<InvestorsManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvestorsManagerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestorsManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
