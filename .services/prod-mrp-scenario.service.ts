import { Injectable } from '@angular/core';
import { PROD_MRPScenarioProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PROD_MRPScenarioService extends PROD_MRPScenarioProvider {
	runMrp(id: number | string) {
		return this.commonService.connect('GET', 'PROD/MRPScenario/RunMRP/' + id, {}).toPromise();
	}

	mrpItemSearch(query: any) {
		return this.commonService.connect('GET', 'PROD/MRPScenario/MRPItemSearch', query);
	}

	customGet(url: string, query: any) {
		return this.commonService.connect('GET', url, query).toPromise();
	}
}