import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaohiemacareComponent } from './baohiemacare.component';

describe('BaohiemacareComponent', () => {
  let component: BaohiemacareComponent;
  let fixture: ComponentFixture<BaohiemacareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BaohiemacareComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaohiemacareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
