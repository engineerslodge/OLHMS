import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './homepage/homepage.component';
import { AboutComponent } from './about/about.component';
import { AdmissionComponent } from './admission/admission.component';
import { ContactComponent } from './contact/contact.component';
import { EnrollComponent } from './enroll/enroll.component';
import { LoginComponent } from './login/login.component';
import { MediaComponent } from './media/media.component';
import { AcademicSetupComponent } from './Admin/academic-setup/academic-setup.component';
import { AdminBoardComponent } from './Admin/admin-board/admin-board.component';
import { AuthGuard } from './Shared/auth-guard.guard';
import { RoleGuard } from './Shared/role-guard.guard';
import { SchAdmissionComponent } from './Admin/sch-admission/sch-admission.component';
import { DetailsProfileComponent } from './Admin/details-profile/details-profile.component';
import { StudentListComponent } from './Admin/student-list/student-list.component';
import { AnnoucementsComponent } from './Admin/annoucements/annoucements.component';
import { SchoolBillsComponent } from './Admin/school-bills/school-bills.component';
import { SchoolBillItemsComponent } from './Admin/school-bill-items/school-bill-items.component';
import { PayOnlineComponent } from './pay-online/pay-online.component';
import { TeachersComponent } from './Admin/teachers/teachers.component';
import { SchoolStoreComponent } from './Admin/school-store/school-store.component';
import { StoreOrdersComponent } from './Admin/store-orders/store-orders.component';
import { TeacherBoardComponent } from './Teacher/teacher-board/teacher-board.component';
import { StudentListsComponent } from './Teacher/student-lists/student-lists.component';
import { TimetableComponent } from './Teacher/timetable/timetable.component';
import { AnnoucemeComponent } from './Teacher/annouceme/annouceme.component';
import { AttendancesComponent } from './Teacher/attendances/attendances.component';
import { CourseModuleComponent } from './Teacher/course-module/course-module.component';
import { CurriculumComponent } from './Teacher/curriculum/curriculum.component';
import { QuizComponent } from './Teacher/quiz/quiz.component';
import { QuizAttemptsComponent } from './Teacher/quiz-attempts/quiz-attempts.component';
import { QuizShowsComponent } from './Teacher/quiz-shows/quiz-shows.component';
import { ReportcardComponent } from './Teacher/reportcard/reportcard.component';
import { ReportsheetComponent } from './Teacher/reportsheet/reportsheet.component';
import { ShowReportComponent } from './Teacher/show-report/show-report.component';
import { StudentViewComponent } from './Teacher/student-view/student-view.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { CommentsComponent } from './Admin/comments/comments.component';
import { ViewReportCardComponent } from './Admin/view-report-card/view-report-card.component';
import { AdminPortalComponent } from './Admin/admin-portal/admin-portal.component';
import { StudentBoardComponent } from './Student/student-board/student-board.component';
import { StudentTimetableComponent } from './Student/student-timetable/student-timetable.component';
import { StudentAnnoucementComponent } from './Student/student-annoucement/student-annoucement.component';
import { StudentProfileComponent } from './Student/student-profile/student-profile.component';
import { InvoicingComponent } from './Student/invoicing/invoicing.component';
import { LearningPageComponent } from './Student/learning-page/learning-page.component';
import { LearningViewComponent } from './Student/learning-view/learning-view.component';
import { QuizDoneComponent } from './Student/quiz-done/quiz-done.component';
import { LearningReportComponent } from './Student/learning-report/learning-report.component';
import { ReportCardsComponent } from './Student/report-cards/report-cards.component';
import { ViewCardsComponent } from './Student/view-cards/view-cards.component';
import { StoresProductsComponent } from './Student/stores-products/stores-products.component';
import { QuickTestComponent } from './Student/quick-test/quick-test.component';
import { SampleQuizComponent } from './Student/sample-quiz/sample-quiz.component';
import { VideosShownComponent } from './Student/videos-shown/videos-shown.component';
import { NewsfeedComponent } from './newsfeed/newsfeed.component';
import { PromotionsComponent } from './Admin/promotions/promotions.component';
import { UploadedLessonsComponent } from './Admin/uploaded-lessons/uploaded-lessons.component';
import { CourseViewsComponent } from './Admin/course-views/course-views.component';
import { QuizChecksComponent } from './Admin/quiz-checks/quiz-checks.component';
import { ParentListComponent } from './Admin/parent-list/parent-list.component';
import { QuizMetricsComponent } from './Admin/quiz-metrics/quiz-metrics.component';
import { ReportMetricsComponent } from './Admin/report-metrics/report-metrics.component';
import { SystemHealthComponent } from './Admin/system-health/system-health.component';
import { StudentpasswordComponent } from './Admin/studentpassword/studentpassword.component';
import { AssignmentsComponent } from './Teacher/assignments/assignments.component';
import { SubmissionComponent } from './Teacher/submission/submission.component';
import { CBTEXamComponent } from './Student/cbtexam/cbtexam.component';
import { StoreProductComponent } from './Student/store-product/store-product.component';
import { PayStatusComponent } from './Student/pay-status/pay-status.component';
import { TransactionsComponent } from './Student/transactions/transactions.component';
import { OrdersViewComponent } from './Student/orders-view/orders-view.component';
import { ViewordersComponent } from './Admin/vieworders/vieworders.component';
import { WorkSheetComponent } from './Teacher/work-sheet/work-sheet.component';
import { WorkplanComponent } from './Student/workplan/workplan.component';
import { ReportTranscriptComponent } from './Teacher/report-transcript/report-transcript.component';

const routes: Routes = [
  {path: '', redirectTo: '/Home', pathMatch: 'full' },
  {path: 'Home', component: HomepageComponent},
  {path: 'About', component: AboutComponent},
  {path: 'Contact', component: ContactComponent},
  {path: 'Media', component: MediaComponent},
  {path: 'Admission', component: AdmissionComponent},
  {path: 'Register', component: EnrollComponent},
  {path: 'Enroll', component: EnrollComponent},
  {path: 'Login', component: LoginComponent},
  {path: 'PayOnline', component: PayOnlineComponent},
  {path: 'News', component: NewsfeedComponent},

  // admin routers 
  {path: 'AdminBoard', component: AdminBoardComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Setup', component: AcademicSetupComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'SchAdmission', component: SchAdmissionComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Details', component: DetailsProfileComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'SchStudent', component: StudentListComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Annoucement', component: AnnoucementsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'SchoolBill', component: SchoolBillsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'SchoolBillItems', component: SchoolBillItemsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Teachers', component: TeachersComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'SchStore', component: SchoolStoreComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'StoreOrders', component: StoreOrdersComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Comments', component: CommentsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'ViewReportCard', component: ViewReportCardComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'AdminPortal', component: AdminPortalComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Promotions', component: PromotionsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Lessons', component: UploadedLessonsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'CourseViews', component: CourseViewsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'QuizChecks', component: QuizChecksComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'ParentLists', component: ParentListComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'QuizMetrics', component: QuizMetricsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'ReportMetrics', component: ReportMetricsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'Systemhealth', component: SystemHealthComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'StudentPassword', component: StudentpasswordComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},
  {path: 'MyOrders2', component: ViewordersComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Admin'},},


  //Teacher 
  {path: 'TeacherBoard', component: TeacherBoardComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'StudentLists', component: StudentListsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Timetable', component: TimetableComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Annouceme', component: AnnoucemeComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Attendances', component: AttendancesComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'CourseModule', component: CourseModuleComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Curriculum', component: CurriculumComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Quiz', component: QuizComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'QuizAttempts', component: QuizAttemptsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'QuizResult', component: QuizShowsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'ReportCard', component: ReportcardComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'ReportSheet', component: ReportsheetComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'ShowReport', component: ShowReportComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'StudentsView', component: StudentViewComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Assignments', component: AssignmentsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'Submission', component: SubmissionComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'WorkSheet', component: WorkSheetComponent  ,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},
  {path: 'ReportTranscript', component: ReportTranscriptComponent  ,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Teacher'},},

//Student Board 

  {path: 'StudentBoard', component: StudentBoardComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'StudentTimeTable', component: StudentTimetableComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'StudentAnnoucement', component: StudentAnnoucementComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'MyProfile', component: StudentProfileComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'Invoicing', component: InvoicingComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'LearnPage', component: LearningPageComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'LearningView', component: LearningViewComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'StudentQuizAttempts', component: QuizDoneComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'LearningReport', component: LearningReportComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'Reportcards', component: ReportCardsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'ViewCards', component: ViewCardsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'Products', component: StoresProductsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'QuickTest', component: QuickTestComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'QuickExam', component: SampleQuizComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'Videos', component: VideosShownComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'CBTExam', component: CBTEXamComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'StoreProduct', component: StoresProductsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'PayProcess', component: StoreProductComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'PayStatus', component: PayStatusComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'Trans', component: TransactionsComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'MyOrders', component: OrdersViewComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},
  {path: 'WorkPlan', component: WorkplanComponent,canActivate:[AuthGuard,RoleGuard], data:{requiredRole : 'Student'},},

  

  {path: '**', component: NotFoundComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
