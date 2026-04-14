import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TeacherServicesService {

sharedData :any; 
 
//  readonly apiUrl = 'http://localhost:57998/api/Teachers/';

readonly apiUrl = 'https://backend.ourladyofhopeschools.com/api/Teachers/'; 
 
constructor(private http : HttpClient, private toastr : ToastrService) { }
 
 safeSuccess(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.success(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }
  
  safeError(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.error(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }

   safeWarning(message: string, title?: string, timeout = 7000) {
    const ref = this.toastr.warning(message, title);
    setTimeout(() => {
      this.toastr.clear(ref.toastId);
    }, timeout);
  }


   GetAcademicSetup(data:any){
     return this.http.get<any>(this.apiUrl+'GetAcademicSetup?token='+data);
   }
   
   GetStudentEnrolled(token:any, center:any , classes :any){
      return this.http.get<any>(this.apiUrl+'GetStudentEnrolled?token='+token+'&center='+center+'&classes='+classes);
   }
 
   GetSubjects(data:any){
    return this.http.get<any>(this.apiUrl+'GetSubjects?token='+data);
   }
  
   GetCurrentScore(token:any, studentid:any,term:any,sessions:any,classes:any){
      return this.http.get<any>(this.apiUrl+'GetCurrentScore?token='+token+'&studentid='+studentid+'&term='+term+'&session='+sessions+'&classes='+classes);
   }

  GetTimeTableRecords (token:any, classs:any, center:any){
    return this.http.get<any>(this.apiUrl+'GetTimeTableRecords?token='+token+'&classs='+classs+'&center='+center);
  }

  DeleteTimeTable (token:any, id:any){
    return this.http.get<any>(this.apiUrl+'DeleteTimeTable?token='+token+'&id='+id);
  }

  CreateTimeTable (data:any){
    return this.http.post<any>(this.apiUrl+'CreateTimeTable',data);
  }

  GetUpcomingSession(token:any,id:any){
    return this.http.get<any>(this.apiUrl+'GetUpcomingSession?token='+token+'&day='+id);
  }
  
  Getannocementdetails(token:any, classes:any , center:any){
    return this.http.get<any>(this.apiUrl+'Getannocementdetails?token='+token+'&classes='+classes+'&center='+center);
  }

  CreateAnnouncement(data:any){
     return this.http.post<any>(this.apiUrl+'CreateAnnouncement',data);
  }

  SaveVideo(formData: FormData): Observable<HttpEvent<any>> {
  const request = new HttpRequest('POST', `${this.apiUrl}savephoto`, formData, {
    reportProgress: true,
    // You can set other headers as needed, e.g., Authorization header
  });

  return this.http.request(request);
}

DeleteAnnouncement(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'DeleteAnnouncement?id='+id+'&token='+token);
}

AttendanceMark(data:any){
  return this.http.post<any>(this.apiUrl+'AttendanceMark',data);
}

GetAttendance(token:any){
    return this.http.get<any>(this.apiUrl+'GetAttendance?token='+token);
}

PostCourse(data:any){
   return this.http.post<any>(this.apiUrl+'PostCourse',data);
}

GetCourseListing(token:any, Class:any){
    return this.http.get<any>(this.apiUrl+'GetCourseListing?token='+token+'&Class='+Class);
}

GetCourseInfo(token:any, Class:any){
    return this.http.get<any>(this.apiUrl+'GetCourseInfo?token='+token+'&Class='+Class);
}

GetCourseInfo2(token:any, Class:any,term:any){
    return this.http.get<any>(this.apiUrl+'GetCourseInfo2?token='+token+'&Class='+Class+'&term='+term);
}


GetCourseDetails(token:any,id:any,term:any){
    return this.http.get<any>(this.apiUrl+'GetCourseDetails?token='+token+'&id='+id+'&term='+term); 

}

DeleteCourse(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'DeleteCourse?id='+id+'&token='+token);
}

AddCurriculum(data:any){
  return this.http.post<any>(this.apiUrl+'AddCurriculum',data); 
}


GetCurriculum(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetCurriculum?id='+id+'&token='+token);
}

DeleteCourseId(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'DeleteCourseId?id='+id+'&token='+token);
}

ToggleLock(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'ToggleLock?id='+id+'&token='+token);
}


GetCurriculumByWeeks(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'GetCurriculumByWeeks?courseId='+id+'&token='+token);
}

PostMCQ(data:any){
    return this.http.post<any>(this.apiUrl+'PostMCQ',data);
}

GetMCQByID(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetMCQByID?id='+id+'&token='+token);
}

GetCBT(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetCBT?id='+id+'&token='+token);
}

GetTitleID(creator:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetTitleID?creator='+creator+'&token='+token);
}

MyQuiz(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'MyQuiz?id='+id+'&token='+token);
}

QuizAttempt(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'QuizAttempt?id='+id+'&token='+token);
}

QuizAttempt2(id:any, token:any,name:any){
  return this.http.get<any>(this.apiUrl+'QuizAttempt2?id='+id+'&token='+token+'&quizname='+name);
}

DeleteMCq(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'DeleteMCq?id='+id+'&token='+token);
}

PostQuestions(data:any){
    return this.http.post<any>(this.apiUrl+'PostQuestions',data);
}

PostMCQSCore(data:any){
    return this.http.post<any>(this.apiUrl+'PostMCQSCore',data);
}

GetQuizInfo(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetQuizInfo?id='+id+'&token='+token);
}

GetQuizInfo2(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetQuizInfo2?id='+id+'&token='+token);
}

GetScores(id:any, token:any){
  return this.http.get<any>(this.apiUrl+'GetScores?id='+id+'&token='+token);
}

UpdateMCQScore(id:any, token:any, emojis:any, comments:any){
  return this.http.get<any>(this.apiUrl+'UpdateMCQScore?id='+id+'&token='+token+'&emojis='+emojis+'&comments='+comments);

}

GetComments(token:any){
  return this.http.get<any>(this.apiUrl+'GetComments?token='+token);
}

GetObjects(token:any){
  return this.http.get<any>(this.apiUrl+'GetObjects?token='+token);
}

DeleteQuizInfo(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'DeleteQuizInfo?id='+id+'&token='+token);
}

DeleteQuizInfo2(id:any,token:any){
    return this.http.get<any>(this.apiUrl+'DeleteQuizInfo2?id='+id+'&token='+token);
}

InsertScores(data:any){
    return this.http.post<any>(this.apiUrl+'InsertScores',data);
}

UpdateScore(data:any){
    return this.http.post<any>(this.apiUrl+'UpdateScore',data);
}

Comments(data:any){
return this.http.post<any>(this.apiUrl+'Comments',data);
}

CompleteRecords(data:any){
return this.http.post<any>(this.apiUrl+'CompleteRecords',data);
}

DeleteComment(id:any,token:any,year:any,term:any){
return this.http.get<any>(this.apiUrl+'DeleteComment?Id='+id+'&token='+token+'&year='+year+'&term='+term);   
}

DeleteScore(id:any,token:any){
return this.http.get<any>(this.apiUrl+'DeleteScore?Id='+id+'&token='+token);   
}

UpdateResult(Id:any,token:any,sessions:any,terms:any,classes:any){
return this.http.get<any>(this.apiUrl+'UpdateResult?Id='+Id+'&token='+token+'&sessions='+sessions+'&terms='+terms+'&classes='+classes);   
}

toBase64(url:any){
return this.http.get<any>(this.apiUrl+'toBase64?url='+url);   
}

GetStudentProfile(id:any,token:any){
  return this.http.get<any>(this.apiUrl+'GetStudentProfile?Id='+id+'&token='+token);   

}

GetInvoicesBill(id:any,token:any){
  return this.http.get<any>(this.apiUrl+'GetInvoicesBill?Id='+id+'&token='+token);   
}

GetPersonalMessage(token:any,MessageTo:any){
  return this.http.get<any>(this.apiUrl+'GetPersonalMessage?token='+token+'&MessageTo='+MessageTo);  
}


GetLearningActivity(id:any, token:any , classes:any, term:any, session:any){
  return this.http.get<any>(this.apiUrl+'GetLearningActivity?Id='+id+'&token='+token+'&classes='+classes+'&term='+term+'&session='+session);   
}


UpdateComments(token:any,Id:any,comments:any,validatedby:any){
    return this.http.get<any>(this.apiUrl+'UpdateComments?token='+token+'&Id='+Id+'&comments='+comments+'&validatedby='+validatedby);   
}

  GetSubjectMetricsQuiz(token:any){
     return this.http.get<any>(this.apiUrl+'GetSubjectMetricsQuiz?token='+token);
   }

  GetStudentMetricsQuiz(token:any){
     return this.http.get<any>(this.apiUrl+'GetStudentMetricsQuiz?token='+token);
   }

   GetStudentGrade(token:any){
     return this.http.get<any>(this.apiUrl+'GetStudentGrade?token='+token);
   }

   PersonalizedInsights(token:any,Id:any){
    return this.http.get<any>(this.apiUrl+'PersonalizedInsights?token='+token+'&Id='+Id); 
   }

   GetHealthCheck(token:any){
     return this.http.get<any>(this.apiUrl+'GetHealthCheck?token='+token);
   }


}
