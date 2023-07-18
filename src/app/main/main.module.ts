import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main.component';
import { ChartsModule } from 'ng2-charts';

// import {MatDatepickerModule} from '@angular/material/datepicker';
import { HeaderComponent } from './header/header.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { WorkOrderComponent } from './work-order/work-order.component';
import { InboxComponent } from './inbox/inbox.component';
import { EmployeesComponent } from './employees/employees.component';
import { UsersComponent } from './users/users.component';
import { ServicesComponent } from './services/services.component';
import { SettingComponent } from './setting/setting.component';
import { HelpComponent } from './help/help.component';
import { MatTabsModule } from '@angular/material/tabs';
import { A11yModule } from '@angular/cdk/a11y';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { PortalModule } from '@angular/cdk/portal';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { CdkTableModule } from '@angular/cdk/table';
import { CdkTreeModule } from '@angular/cdk/tree';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatBadgeModule } from '@angular/material/badge';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTreeModule } from '@angular/material/tree';
import { TransactionComponent } from './transaction/transaction.component';
import { BannerComponent } from './banner/banner.component';
import { AvatarComponent } from './1component/avatar/avatar.component';
import { AuthFormComponent } from './1component/auth-form/auth-form.component';
import { BadgeComponent } from './1component/badge/badge.component';
import { BarChartComponent } from './1component/bar-chart/bar-chart.component';
import { BasicTableComponent } from './1component/basic-table/basic-table.component';
import { ButtonGroupComponent } from './1component/button-group/button-group.component';
import { ButtonComponent } from './1component/button/button.component';
import { CardComponent } from './1component/card/card.component';
import { DataTableComponent } from './1component/data-table/data-table.component';
import { DropdownComponent } from './1component/dropdown/dropdown.component';
import { FormChecksComponent } from './1component/form-checks/form-checks.component';
import { FormGroupComponent } from './1component/form-group/form-group.component';
import { IconComponent } from './1component/icon/icon.component';
import { InputGroupComponent } from './1component/input-group/input-group.component';
import { PieChartComponent } from './1component/pie-chart/pie-chart.component';
import { TagComponent } from './1component/tag/tag.component';
import { NotificationComponent } from './notification/notification.component';
import { ExpreesServiceModelComponent } from './dashboard/exprees-service-model/exprees-service-model.component';
import { QuillConfigModule } from 'ngx-quill/config';
import { NotificationSocketioService } from './notificationSocketio.service';
import { FileNameDialogComponent } from './report-individual/file-name-dialog/file-name-dialog.component';
import { GenerateIndividualReportComponent } from './report-individual/generate-individual-report/generate-individual-report.component';
import { ListIndividualReportComponent } from './report-individual/list-individual-report/list-individual-report.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
// import { FaqComponent } from './faq/faq.component';


@NgModule({
  declarations: [
    MainComponent,
    HeaderComponent,
    DashboardComponent,
    WorkOrderComponent,
    InboxComponent,
    EmployeesComponent,
    UsersComponent,
    ServicesComponent,
    SettingComponent,
    
    HelpComponent,
    TransactionComponent,
    BannerComponent,
    // PrivacyPolicyComponent,
    //  UI Component Library
    ListIndividualReportComponent,
    GenerateIndividualReportComponent,
    FileNameDialogComponent,
    // AlertComponent,
    AvatarComponent,

    BadgeComponent,
    TagComponent,
    ButtonComponent,
    ButtonGroupComponent,
    FormGroupComponent,
    InputGroupComponent,
    FormChecksComponent,
    AuthFormComponent,
    DropdownComponent,
    IconComponent,
    CardComponent,
    BasicTableComponent,
    DataTableComponent,
    PieChartComponent,
    BarChartComponent,
    NotificationComponent,
    ExpreesServiceModelComponent,
    PrivacyPolicyComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatNativeDateModule,
    NgxPaginationModule,
    MainRoutingModule,
    MatTabsModule,
    ChartsModule,
    QuillConfigModule.forRoot({
      modules: {
        syntax: false,
        toolbar: [
          ['bold', 'italic', 'underline', 'strike'], // toggled buttons
          ['blockquote', 'code-block'],

          [{ header: 1 }, { header: 2 }], // custom button values
          [{ list: 'ordered' }, { list: 'bullet' }],
          [{ script: 'sub' }, { script: 'super' }], // superscript/subscript
          [{ indent: '-1' }, { indent: '+1' }], // outdent/indent
          [{ direction: 'rtl' }], // text direction

          [{ size: ['small', false, 'large', 'huge'] }], // custom dropdown
          [{ header: [1, 2, 3, 4, 5, 6, false] }],

          [{ color: [] }, { background: [] }], // dropdown with defaults from theme
          [{ font: [] }],
          [{ align: [] }],

          ['clean'], // remove formatting button

          ['link'],
        ],
      },
    }),
  ],
  providers: [NotificationSocketioService],
  exports: [
    MatTabsModule,
    DropdownComponent,
    A11yModule,
    CdkStepperModule,
    CdkTableModule,

    CdkTreeModule,
    DragDropModule,
    MatAutocompleteModule,
    MatBadgeModule,
    MatBottomSheetModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatCheckboxModule,
    MatChipsModule,
    MatStepperModule,
    MatDatepickerModule,
    MatDialogModule,
    MatDividerModule,
    MatExpansionModule,
    MatGridListModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatMenuModule,
    MatNativeDateModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatRippleModule,
    MatSelectModule,
    MatSidenavModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatSnackBarModule,
    MatSortModule,
    MatTableModule,
    MatTabsModule,
    MatToolbarModule,
    MatTooltipModule,
    MatTreeModule,
    PortalModule,
    ScrollingModule,
  ],
})
export class MainModule {}
