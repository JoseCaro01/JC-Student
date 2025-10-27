import { Component, computed, OnInit, signal, WritableSignal } from '@angular/core';
import { ModalService, ThemeService } from '../../../../../core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AuthRepository } from '../../../domain';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ErrorModalComponent, ProgressCircularIndicatorComponent } from '../../../../../shared';
import { first } from 'rxjs';
import { Modal } from 'bootstrap';
import { LoginRequest } from '../../../data';
import { Router } from '@angular/router';



@Component({
  selector: 'app-login-page',
  imports: [CommonModule, TranslateModule, FormsModule, ReactiveFormsModule, ProgressCircularIndicatorComponent],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss'
})
export class LoginPage implements OnInit {

  loginForm!: FormGroup;
  showPassword: WritableSignal<'text' | 'password'> = signal('password');
  loading: WritableSignal<boolean> = signal(false);
  isDark = computed(() =>
    this.themeService.theme() === 'dark'
  );


  constructor(public themeService: ThemeService, private authRepository: AuthRepository, private formBuilder: FormBuilder, private router: Router,private modalService:ModalService) {

  }
  
  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: new FormControl('', [Validators.required, Validators.email,]),
      password: new FormControl('', [Validators.minLength(8)]),
    })
  }

  togglePassword() {
    this.showPassword.update((value) => value == 'password' ? 'text' : 'password');
  }

  onLogin() {
    this.loading.set(true);
    const data: LoginRequest = this.loginForm.value;
    this.authRepository.login(data).pipe(first()).subscribe((result) => {
      this.loading.set(false);
      if (result.isFailure()) {
        this.modalService.showErrorModal(result.error,()=>{})
        // const modalEl = document.getElementById('errorModal');
        // if (modalEl) {
        //   const modal = new Modal(modalEl);
        //   modal.show();
        // }
        return;
      }
      this.router.navigate(['/']);
    })
  }


}
