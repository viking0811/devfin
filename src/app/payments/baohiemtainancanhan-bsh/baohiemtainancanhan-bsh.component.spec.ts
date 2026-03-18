import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaohiemtainancanhanBSHComponent } from './baohiemtainancanhan-bsh.component';

describe('BaohiemtainancanhanBSHComponent', () => {
  let component: BaohiemtainancanhanBSHComponent;
  let fixture: ComponentFixture<BaohiemtainancanhanBSHComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BaohiemtainancanhanBSHComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaohiemtainancanhanBSHComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
