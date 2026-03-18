import { Component, OnInit, TemplateRef } from '@angular/core';
import { ITContent } from '@models/content.model';
import { ContentService } from '@services/content/content.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BOOLEAN_SELECT, CONTENT_TEMPLATE, STATUS_SELECTOR } from 'src/utils/constant';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ERROR } from 'src/utils/validation';
import { Editor, Toolbar } from 'ngx-editor';
import { CommonService } from '@services/common/common.service';
import { Pipe, PipeTransform } from '@angular/core';
import { ProtectService } from '@services/protect/protect.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-content-manager',
  templateUrl: './content-manager.component.html',
  styleUrls: ['./content-manager.component.css']
})
export class ContentManagerComponent implements OnInit {
  contents: ITContent[] = []
  content : ITContent = {
    ...CONTENT_TEMPLATE
  }

  page: number = 1
  total: number = 10
  pageSize: number = 10
  tempID: number = 0
  tempImage: any
  dialogType: string = ''
  dialogName: string = ''
  CurrentLang:any;
  disableInput: boolean = false
  detail!: Editor;
  toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{ heading: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }],
    ['link', 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right', 'align_justify'],
  ];

  form: FormGroup = this._formBuilder.group({
    title: ['', Validators.required],
    image: ['', Validators.required],
    status: [true],
    description: ['', Validators.required],
    detail: ['', Validators.required]
  })

  constructor(
    private _service: ContentService,
    private _formBuilder: FormBuilder,
    private _common: CommonService,
    private _modal: NgbModal,
    private _protect: ProtectService,
    public _translate: TranslateService
  ) {this.CurrentLang = _translate.getDefaultLang();
    _translate.onLangChange.subscribe((e:any)=>{
      this.CurrentLang= e.lang;
      this.getContents()
    }) }

  ngOnInit(): void {
    this.getContents()
    this.detail = new Editor();
  }

  getContents(){
    this._service.getContents(this.CurrentLang).subscribe(data => {
      this.contents = data
    })
  }

  getContentbyID(id: number) {
    this._service.getContentbyID(id, this.CurrentLang).subscribe(res => {
      this.content = res
      this.onInitData(this.content)
    })
  }

  onSave() {
    let payload = {
      // ...this.content,
      id: this.tempID || 0,
      name: this.form.controls['title'].value || '',
      metaTitle: this._protect.formatMetaTile(this.form.controls['title'].value),
      description: this.form.controls['description'].value || '',
      image: this.form.controls['image'].value || '',
      status: this.form.controls['status'].value || false,
      detail: this.form.controls['detail'].value || '',
      // createdDate: this.dialogType === 'add' ? new Date().toISOString() : '',
      // modifiedDate: this.dialogType === 'edit' ? new Date().toISOString() : '',
      "categoryID": 0,
      "warranty": 0,
      "createdDate": new Date().toISOString(),
      "createdBy": "admin",
      "modifiedDate": new Date().toISOString(),
      "modifiedBy": "admin",
      "metaKeywords": "string",
      "metaDescriptions": "string",
      topHot: new Date().toISOString(),
      "viewCount": 0,
      "tags": "string",
      "language": "vie",
    }

    this.dialogType === 'add' && this._service.postContent(payload, this.CurrentLang).subscribe((res: any) => {
      res && this.getContents()
    })

    this.dialogType === 'edit' && this._service.putContent(this.tempID, payload, this.CurrentLang).subscribe((res: any) => {
      res && this.getContents()
    })

    this.onEmpty()
  }

  onInitData(data: any) {
    this.form.controls['title'].setValue(data.name)
    this.form.controls['image'].setValue(data.image)
    this.form.controls['status'].setValue(data.status)
    this.form.controls['description'].setValue(data.description)
    this.form.controls['detail'].setValue(data.detail)
  }

  onEmpty() {
    this.form.controls['title'].setValue('')
    this.form.controls['image'].setValue('')
    this.form.controls['status'].setValue(true)
    this.form.controls['description'].setValue('')
    this.form.controls['detail'].setValue('')
  }

  selectFile(e: any) {
    this.tempImage = e.target.files

    let formData = new FormData()
    for (let file of this.tempImage) {
      formData.append('files', file)
    }

    this._common.uploads(formData).subscribe((res: any) => {
      this.form.controls['image'].setValue(res[0].name)
    })
  }

  onSort() {
  }

  dialogHandler(type: string, row: any, content: TemplateRef<any>) {
    this.dialogType = type
    type === 'view' ? (this.disableInput = true) : (this.disableInput = false)
    // type === 'edit' && (this.tempID = row.id)
    type !== 'add' && this.getContentbyID(row.id)

    switch (type) {
      case 'add':
        this.dialogName = 'Thêm mới'
        this._modal.open(content, { size: 'lg', centered: true, scrollable: true });
        break
      case 'view':
        this.dialogName = 'Chi tiết'
        this._modal.open(content, { size: 'lg', centered: true, scrollable: true });
        break
      // case 'edit':
      //   this.dialogName = 'Cập nhật'
      //   this._modal.open(content, { size: 'lg', centered: true, scrollable: true });
      //   break
      case 'delete':
        this._modal.open(content, { centered: true });
        break
      default:
        console.log('Something wrong!!!')
    }
  }

  onDelete(id: number) {
    this._service.deleteContent(id, this.CurrentLang).subscribe()
    this.contents = []
    this.getContents()
    this._modal.dismissAll();
  }

  error = ERROR
  boolean = BOOLEAN_SELECT
}
