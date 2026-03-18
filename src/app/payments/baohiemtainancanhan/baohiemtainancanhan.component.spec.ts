import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaohiemtainancanhanComponent } from './baohiemtainancanhan.component';

describe('BaohiemtainancanhanComponent', () => {
  let component: BaohiemtainancanhanComponent;
  let fixture: ComponentFixture<BaohiemtainancanhanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BaohiemtainancanhanComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaohiemtainancanhanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
