import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CompraExitosaComponent } from './compra-exitosa.component';

describe('CompraExitosaComponent', () => {
  let component: CompraExitosaComponent;
  let fixture: ComponentFixture<CompraExitosaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompraExitosaComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CompraExitosaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});