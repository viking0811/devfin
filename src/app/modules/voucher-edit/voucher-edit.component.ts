import { BOOLEAN_SELECT } from 'src/utils/constant';
import { ERROR } from 'src/utils/validation';

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastService } from '@services/toast.service';
import { TokenService } from '@services/token.service';
import { VoucherService } from '@services/voucher/voucher.service';

@Component({
  selector: 'app-voucher-edit',
  templateUrl: './voucher-edit.component.html',
  styleUrls: ['./voucher-edit.component.css']
})
export class VoucherEditComponent implements OnInit {

  error = ERROR
  boolean = BOOLEAN_SELECT
  voucher: any = {
    id: 0,
    loaiVoucher: '',
    maVoucher: '',
    phanTram: 0
  }
  voucherId: number = 0
  page: number = 1
  total: number = 10
  pageSize: number = 10
  disableInput: boolean = false
  form: FormGroup = this.formBuilder.group({
    loaiVoucher: ['', Validators.required],
    maVoucher: [''],
    phanTram: [5, Validators.required],
  })

  constructor(
    private _service: VoucherService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    public _toast: ToastService,
    private _token: TokenService,
  ) {
    this.voucherId = +this.route.snapshot.params['id']
  }

  ngOnInit(): void {
    this.voucherId !== 0 && this.getVoucherByID(this.voucherId)
  }

  getVoucherByID(id: number) {
    this._service.getVoucherByID(id).subscribe(res => {
      this.voucher = res
      this.onInitData(this.voucher)
    })
  }

  onInitData(data: any) {
    this.form.controls['loaiVoucher'].setValue(data.loaiVoucher)
    this.form.controls['maVoucher'].setValue(data.maVoucher)
    this.form.controls['phanTram'].setValue(data.phanTram)
  }

  onSave() {
    let payload = {
      id: this.voucherId || 0,
      "loaiVoucher": this.form.controls['loaiVoucher'].value,
      "maVoucher": this.form.controls['maVoucher'].value,
      "phanTram": this.form.controls['phanTram'].value
    }

    this.voucherId ? this.onUpdate(payload) : this.onCreate(payload)
  }

  onCreate(payload: any): void {
    this._service.postVoucher(payload).subscribe((res: any) => {
      if (res.status === 401) {
        alert('Phiên đăng nhập đã hết hạn !')
        this._token.signOut()
        window.location.href = 'admin/login'
      }
      else if (res.status === 400 || res.status === 500) {
        this._toast.show('Thêm mới voucher thất bại !', { icon: 'error', classname: 'bg-danger text-light' })
      } else {
        this._toast.show('Thêm mới voucher thành công !', { icon: 'check_circle', classname: 'bg-success text-light' })
        this.router.navigate(['/admin/vouchers-manager']);
      }
    })
  }

  onUpdate(payload: any): void {
    this._service.putVoucher(payload).subscribe((res: any) => {
      if (res.status === 401) {
        alert('Phiên đăng nhập đã hết hạn !')
        this._token.signOut()
        window.location.href = 'admin/login'
      }
      else if (res.status === 400 || res.status === 500) {
        this._toast.show('Cập nhật voucher thất bại !', { icon: 'error', classname: 'bg-danger text-light' })
      } else {
        this._toast.show('Cập nhật voucher thành công !', { icon: 'check_circle', classname: 'bg-success text-light' })
        this.router.navigate(['/admin/vouchers-manager']);
      }
    })
  }

}
