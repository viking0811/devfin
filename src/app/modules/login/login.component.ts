import { AuthService } from '@services/auth/auth.service';
import { Component, OnInit, TemplateRef } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ERROR, VALID } from 'src/utils/validation';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { LOGIN_POINTERS, LOGIN_USPS } from 'src/utils/constant';
import { TokenService } from '@services/token.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '@services/toast.service';
import { ProtectService } from '@services/protect/protect.service';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  isShow: boolean = false
  showType: string = 'password'
  isRegister: boolean = false
  isLoggedIn: boolean = false;
  isLoginFailed: boolean = false;
  submitted: boolean = false;
  message: string = '';
  subLabel: string = 'COMMON.LOGIN'
  session: any
  hasParent: boolean = true
  disableInput: boolean = false

  login: FormGroup = this._formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  })

  register: FormGroup = this._formBuilder.group(
    {
      hoten: ['', Validators.required],
      so_dien_thoai: ['', [Validators.required, Validators.pattern(VALID.PHONE)]],
      verify: ['', Validators.required],
      cmnd: ['', [Validators.required, Validators.pattern(VALID.CCCD)]],
      email: ['', [Validators.required,]],
      mat_khau: ['', [Validators.required, Validators.minLength(8)]],
      xac_nhan: ['', [Validators.required, Validators.minLength(8)]],
      nguoi_gioi_thieu: [''],
    },
    {
      validators: [this._service.match('mat_khau', 'xac_nhan')]
    }
  )
  windowRef: any;
  phone: any;
  user: any;
  errorVerify: boolean = true
  public stepValue = 1

  constructor(
    private titleService: Title,
    private _service: AuthService,
    private tokenStorage: TokenService,
    private _formBuilder: FormBuilder,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private _router: Router,
    public _toast: ToastService,
    private win: ProtectService
  ) {
    this.handleUserCode()
  }

  ngOnInit(): void {
    if (this.tokenStorage.getToken()) {
      this.isLoggedIn = true;
      this._router.navigateByUrl('/')
    } else {
      this.titleService.setTitle('Fiimee - Login');
    }

    this.windowRef = this.win.windowRef

    this.windowRef.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
      size: 'invisible',
      callback: (response: any) => {
        // Recaptcha resolved
      },
      'expired-callback': () => {
        // Recaptcha expired
      }
    })

    this.windowRef.recaptchaVerifier.render()
  }

  // convenience getter for easy access to form fields
  get l() { return this.login.controls; }
  get r() { return this.register.controls; }

  handleUserCode() {
    const user = this.route.snapshot.params['user']
    user ? (
      this.disableInput = true,
      this.r['nguoi_gioi_thieu'].setValue(user),
      this.titleService.setTitle('Fiimee - Register'),
      this.subLabel = 'COMMON.REGISTER',
      this.isRegister = true
    ) : (
      this.disableInput = false,
      this.hasParent = false
    )
  }

  onLogin(f: any, warming: TemplateRef<any>, notice: TemplateRef<any>) {
    this.submitted = true

    if (f.valid) {
      const payload = {
        username: this.login.controls['username'].value,
        password: this.login.controls['password'].value
      }

      this._service.onLogin(payload).subscribe(data => {
        // if (data.token) {
        if (data) {
          this._toast.show('LOGIN.SUCCESS', { icon: 'check_circle', classname: 'bg-success text-light' });

          this.tokenStorage.saveToken(data.token);
          this.tokenStorage.saveUser({
            role: data.role,
            username: data.username,
            ma_nv: data.ma_nv,
            ho_ten: data.ho_ten,
          });

          this.isLoginFailed = false;
          this.isLoggedIn = true;
          window.location.href = '/'
        } else {
          this._toast.show('LOGIN.FAIL', { icon: 'error', classname: 'bg-danger text-light' });
          this.message = 'LOGIN.NOTI_CONTENT2'
          this.modalService.open(notice, { centered: true })
        }
      })
    } else this.modalService.open(warming, { centered: true })
  }

  onRegister(f: any, warming: TemplateRef<any>, notice: TemplateRef<any>) {
    this.submitted = true

    if (f.valid) {
      const payload = {
        hoten: this.register.controls['hoten'].value,
        so_dien_thoai: this.register.controls['so_dien_thoai'].value,
        cmnd: this.register.controls['cmnd'].value,
        email: this.register.controls['email'].value,
        mat_khau: this.register.controls['mat_khau'].value,
        so_dien_thoai_gioi_thieu: this.register.controls['nguoi_gioi_thieu'].value || '',
      }
      // console.log(payload)
      this._service.onRegister(payload).subscribe(
        data => {
          // console.log(data);
          if (data.message === 'ok') {
            this._toast.show('LOGIN.RES_SUCCESS', { icon: 'check_circle', classname: 'bg-success text-light' });
            this.message = 'LOGIN.RES_SUCCESS_CONTENT'
            this.modalService.open(notice, { centered: true })
            this.formHandler(false)
            this._router.navigateByUrl('/download')
          }
          else if(data.message === 'Email không hợp lệ'){
            this._toast.show('ERROR.EMAIL', { icon: 'error', classname: 'bg-danger text-light' });
          } else {
            this._toast.show('LOGIN.RES_FAIL', { icon: 'error', classname: 'bg-danger text-light' });
            this._toast.show('LOGIN.SAMEID', { icon: 'error', classname: 'bg-danger text-light' });
            this.message = 'LOGIN.SAMEID_CONTENT'
            this.modalService.open(notice, { centered: true })
          }
        })
    } else this.modalService.open(warming, { centered: true })
  }

  onSendCode() {
    let phone = ''
    if (this.r['so_dien_thoai'].value) {
      phone = this.r['so_dien_thoai'].value.replace('0', '+84')
    }
    const appVerifier = this.windowRef.recaptchaVerifier;

    firebase.auth().signInWithPhoneNumber(phone, appVerifier)
      .then((result: any) => {
        this.windowRef.confirmationResult = result;
        this._toast.show('LOGIN.SEND', { icon: 'check_circle', classname: 'bg-success text-light' });
        this._toast.show('LOGIN.CHECK_PHONE', { icon: 'smartphone', classname: 'bg-white text-body' });
      })
      .catch((error: any) => {
        this._toast.show('LOGIN.SEND_FAIL', { icon: 'error', classname: 'bg-danger text-light' });
      });
  }

  onVerify() {
    if (this.r['verify'].value.length < 6) {
      return
    }

    this.windowRef.confirmationResult.confirm(this.r['verify'].value)
      .then((result: any) => {
        this.user = result.user
        this.errorVerify = false
        this._toast.show('LOGIN.VERIFY_SUCCESS', { icon: 'check_circle', classname: 'bg-success text-light' });
      })
      .catch((error: any) => {
        console.log(error, "Incorrect code entered?")
        this.errorVerify = true
        this._toast.show('LOGIN.VERIFY_FAIL', { icon: 'error', classname: 'bg-danger text-light' });
      });
  }

  onShow() {
    this.isShow = !this.isShow
    this.showType = this.isShow ? 'text' : 'password'
  }

  formHandler(isRegister: boolean) {
    this.isRegister = isRegister
    this.subLabel = isRegister ? 'COMMON.REGISTER' : 'COMMON.LOGIN'
    this.titleService.setTitle(`Fiimee - Login`)
  }


  onController(e: number, f: any, content: TemplateRef<any>) {
    // If any input in any step has invalid, open modal notice "Please fill the form", then warning
    // If all input in any step hasn't invalid, fee next step
    switch (this.stepValue) {
      case 1:
        if (
          f.controls['hoten']?.invalid |
          f.controls['cmnd']?.invalid
        ) {
          this.modalService.open(content, { centered: true })

          f.controls['hoten']!.touched = true
          f.controls['cmnd']!.touched = true
        } else this.stepValue += e
        break
      case 2:
        if (
          f.controls['so_dien_thoai']?.invalid |
          f.controls['mat_khau']?.invalid |
          f.controls['xac_nhan']?.invalid
        ) {
          this.modalService.open(content, { centered: true })

          f.controls['so_dien_thoai']!.touched = true
          f.controls['mat_khau']!.touched = true
          f.controls['xac_nhan']!.touched = true
        } else {
          this.stepValue += e

          e === 1 && this.onSendCode()
        }
        break
      case 3:
        if (f.controls['verify']?.invalid) {
          this.modalService.open(content, { centered: true })

          f.controls['verify']!.touched = true
        } else this.stepValue += e
        break
      default:
        this.modalService.open(content, { centered: true })
    }
  }

  valid = VALID
  error = ERROR
  pointers = LOGIN_POINTERS
  usps = LOGIN_USPS
}
