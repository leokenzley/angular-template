import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalFormSystem } from './modal-form-system';

describe('ModalFormSystem', () => {
  let component: ModalFormSystem;
  let fixture: ComponentFixture<ModalFormSystem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalFormSystem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalFormSystem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
