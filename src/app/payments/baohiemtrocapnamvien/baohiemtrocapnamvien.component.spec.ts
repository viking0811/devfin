import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaohiemtrocapnamvienComponent } from './baohiemtrocapnamvien.component';

describe('BaohiemtrocapnamvienComponent', () => {
  let component: BaohiemtrocapnamvienComponent;
  let fixture: ComponentFixture<BaohiemtrocapnamvienComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BaohiemtrocapnamvienComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaohiemtrocapnamvienComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
