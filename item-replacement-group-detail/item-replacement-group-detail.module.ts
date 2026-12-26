import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { ItemReplacementGroupDetailPage } from './item-replacement-group-detail.page';

const routes: Routes = [
	{
		path: '',
		component: ItemReplacementGroupDetailPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [ItemReplacementGroupDetailPage]
})
export class ItemReplacementGroupDetailPageModule {}
