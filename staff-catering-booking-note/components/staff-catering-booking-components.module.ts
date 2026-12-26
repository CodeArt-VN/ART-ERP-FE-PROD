import { NgModule } from '@angular/core';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { CommonModule } from '@angular/common';
import { ShareModule } from 'src/app/share.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CateringBookingScheduleComponent } from './catering-booking-schedule/catering-booking-schedule.component';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, ShareModule, FormsModule, ReactiveFormsModule],
	declarations: [CateringBookingScheduleComponent],
	exports: [CateringBookingScheduleComponent],
})
export class StaffCateringBookingComponentsModule {}
