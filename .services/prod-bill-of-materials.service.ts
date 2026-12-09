import { Injectable } from '@angular/core';
import { PROD_BillOfMaterialsProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PROD_BillOfMaterialsService extends PROD_BillOfMaterialsProvider {
	componentSearch(query: any) {
		return this.commonService.connect('GET', 'PROD/BillOfMaterials/ComponentSearch/', query);
	}

	itemSearch(query: any) {
		return this.commonService.connect('GET', 'PROD/BillOfMaterials/ItemSearch/', query);
	}

	importExcel(id: number | string, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'PROD/BillOfMaterials/ImportExcel/' + id, formData).toPromise();
	}
}