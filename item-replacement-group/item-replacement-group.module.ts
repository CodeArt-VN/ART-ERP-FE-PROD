import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShareModule } from 'src/app/share.module';
import { ItemReplacementGroupPage } from './item-replacement-group.page';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ShareModule, RouterModule.forChild([{ path: '', component: ItemReplacementGroupPage }])],
	declarations: [ItemReplacementGroupPage],
})
export class ItemReplacementGroupPageModule {}
