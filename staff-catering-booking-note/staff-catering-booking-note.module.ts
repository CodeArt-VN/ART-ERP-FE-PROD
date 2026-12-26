import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StaffCateringBookingNotePage } from './staff-catering-booking-note.page';
import { ShareModule } from 'src/app/share.module';
import { StaffCateringBookingComponentsModule } from './components/staff-catering-booking-components.module';

@NgModule({
	imports: [
		IonicStandaloneModule,
		CommonModule,
		FormsModule,
		ReactiveFormsModule,
		ShareModule,
		StaffCateringBookingComponentsModule,
		RouterModule.forChild([{ path: '', component: StaffCateringBookingNotePage }]),
	],
	declarations: [StaffCateringBookingNotePage],
})
export class StaffCateringBookingNotePageModule {}
