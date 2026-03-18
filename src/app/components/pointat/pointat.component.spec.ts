import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PointatComponent } from './pointat.component';

describe('PointatComponent', () => {
  let component: PointatComponent;
  let fixture: ComponentFixture<PointatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PointatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PointatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
