import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepcontrollerComponent } from './stepcontroller.component';

describe('StepcontrollerComponent', () => {
  let component: StepcontrollerComponent;
  let fixture: ComponentFixture<StepcontrollerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StepcontrollerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepcontrollerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
