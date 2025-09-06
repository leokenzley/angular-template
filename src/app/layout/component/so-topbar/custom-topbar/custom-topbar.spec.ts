import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomTopbar } from './custom-topbar';

describe('CustomTopbar', () => {
  let component: CustomTopbar;
  let fixture: ComponentFixture<CustomTopbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomTopbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomTopbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
