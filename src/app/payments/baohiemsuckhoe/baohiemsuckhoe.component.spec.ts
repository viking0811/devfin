import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaohiemsuckhoeComponent } from './baohiemsuckhoe.component';

describe('BaohiemsuckhoeComponent', () => {
  let component: BaohiemsuckhoeComponent;
  let fixture: ComponentFixture<BaohiemsuckhoeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BaohiemsuckhoeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaohiemsuckhoeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
