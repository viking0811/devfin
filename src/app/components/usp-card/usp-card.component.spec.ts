import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UspCardComponent } from './usp-card.component';

describe('UspCardComponent', () => {
  let component: UspCardComponent;
  let fixture: ComponentFixture<UspCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UspCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UspCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
