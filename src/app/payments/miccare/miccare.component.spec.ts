import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiccareComponent } from './miccare.component';

describe('MiccareComponent', () => {
  let component: MiccareComponent;
  let fixture: ComponentFixture<MiccareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MiccareComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiccareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
