import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuitarAboutComponent } from './guitar-about.component';

describe('GuitarAboutComponent', () => {
  let component: GuitarAboutComponent;
  let fixture: ComponentFixture<GuitarAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuitarAboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuitarAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
