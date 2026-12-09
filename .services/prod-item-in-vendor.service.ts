import { Injectable } from '@angular/core';
import { PROD_ItemInVendorProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PROD_ItemInVendorService extends PROD_ItemInVendorProvider {
	importItemInVendor(contactId: number | string, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'PROD/ItemInVendor/ImportItemInVendor/' + contactId, formData).toPromise();
	}
}