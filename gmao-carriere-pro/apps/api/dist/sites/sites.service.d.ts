import { Repository } from 'typeorm';
import { Site } from './site.entity';
export declare class SitesService {
    private sitesRepository;
    constructor(sitesRepository: Repository<Site>);
    create(createSiteDto: any): Promise<Site>;
    findAll(): Promise<Site[]>;
    findOne(id: number): Promise<Site>;
    update(id: number, updateSiteDto: any): Promise<Site>;
    remove(id: number): Promise<void>;
    findActiveSites(): Promise<Site[]>;
    getSiteStatistics(siteId: number): Promise<any>;
}
