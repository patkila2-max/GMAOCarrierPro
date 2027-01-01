import { SitesService } from './sites.service';
export declare class SitesController {
    private readonly sitesService;
    constructor(sitesService: SitesService);
    create(createSiteDto: any): Promise<import("./site.entity").Site>;
    findAll(): Promise<import("./site.entity").Site[]>;
    findActive(): Promise<import("./site.entity").Site[]>;
    findOne(id: string): Promise<import("./site.entity").Site>;
    getStatistics(id: string): Promise<any>;
    update(id: string, updateSiteDto: any): Promise<import("./site.entity").Site>;
    remove(id: string): Promise<void>;
}
