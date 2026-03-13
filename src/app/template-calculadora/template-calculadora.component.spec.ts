import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateCalculadoraComponent } from './template-calculadora.component';

describe('TemplateCalculadoraComponent', () => {
  let component: TemplateCalculadoraComponent;
  let fixture: ComponentFixture<TemplateCalculadoraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateCalculadoraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateCalculadoraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
