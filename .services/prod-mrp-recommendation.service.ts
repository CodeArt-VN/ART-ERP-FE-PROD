import { Injectable } from '@angular/core';
import { PROD_MRPRecommendationProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PROD_MRPRecommendationService extends PROD_MRPRecommendationProvider {
	changePreferVendors(submitItem: any) {
		return this.commonService.connect('POST', 'PROD/MRPRecommendation/ChangePreferVendors', submitItem).toPromise();
	}

	createPurchaseRequest(query: any) {
		return this.commonService.connect('GET', 'PROD/MRPRecommendation/CreatePurchaseRequest', query).toPromise();
	}
}