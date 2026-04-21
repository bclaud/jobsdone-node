import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

import { CronJob } from '../models/CronJob';
import { CronJobCreateRequest } from '../models/CronJobCreateRequest';
import { CronJobResponse } from '../models/CronJobResponse';
import { CronJobUpdateRequest } from '../models/CronJobUpdateRequest';
import { CronJobsResponse } from '../models/CronJobsResponse';
import { CronStats } from '../models/CronStats';
import { EnqueueRequest } from '../models/EnqueueRequest';
import { EnqueueRequestSchedulerOpts } from '../models/EnqueueRequestSchedulerOpts';
import { EnqueueResponse } from '../models/EnqueueResponse';
import { EnqueueResponseData } from '../models/EnqueueResponseData';
import { JobStats } from '../models/JobStats';
import { ModelError } from '../models/ModelError';
import { ObanJob } from '../models/ObanJob';
import { ObanJobResponse } from '../models/ObanJobResponse';
import { ObanJobsResponse } from '../models/ObanJobsResponse';
import { User } from '../models/User';
import { UserCreateRequest } from '../models/UserCreateRequest';
import { UserResponse } from '../models/UserResponse';
import { UserStatsResponse } from '../models/UserStatsResponse';
import { UserStatsResponseData } from '../models/UserStatsResponseData';
import { ValidationErrors } from '../models/ValidationErrors';

import { ObservableCronJobsApi } from "./ObservableAPI";
import { CronJobsApiRequestFactory, CronJobsApiResponseProcessor} from "../apis/CronJobsApi";

export interface CronJobsApiJobsDoneWebCronControllerCreateRequest {
    /**
     * Cron job params
     * @type CronJobCreateRequest
     * @memberof CronJobsApijobsDoneWebCronControllerCreate
     */
    cronJobCreateRequest: CronJobCreateRequest
}

export interface CronJobsApiJobsDoneWebCronControllerDeleteRequest {
    /**
     * Cron job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof CronJobsApijobsDoneWebCronControllerDelete
     */
    id: string
}

export interface CronJobsApiJobsDoneWebCronControllerIndexRequest {
}

export interface CronJobsApiJobsDoneWebCronControllerPauseRequest {
    /**
     * Cron job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof CronJobsApijobsDoneWebCronControllerPause
     */
    id: string
}

export interface CronJobsApiJobsDoneWebCronControllerResumeRequest {
    /**
     * Cron job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof CronJobsApijobsDoneWebCronControllerResume
     */
    id: string
}

export interface CronJobsApiJobsDoneWebCronControllerShowRequest {
    /**
     * Cron job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof CronJobsApijobsDoneWebCronControllerShow
     */
    id: string
}

export interface CronJobsApiJobsDoneWebCronControllerUpdateRequest {
    /**
     * Cron job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof CronJobsApijobsDoneWebCronControllerUpdate
     */
    id: string
    /**
     * Cron job update params
     * @type CronJobUpdateRequest
     * @memberof CronJobsApijobsDoneWebCronControllerUpdate
     */
    cronJobUpdateRequest: CronJobUpdateRequest
}

export class ObjectCronJobsApi {
    private api: ObservableCronJobsApi

    public constructor(configuration: Configuration, requestFactory?: CronJobsApiRequestFactory, responseProcessor?: CronJobsApiResponseProcessor) {
        this.api = new ObservableCronJobsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerCreateWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerCreateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        return this.api.jobsDoneWebCronControllerCreateWithHttpInfo(param.cronJobCreateRequest,  options).toPromise();
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerCreate(param: CronJobsApiJobsDoneWebCronControllerCreateRequest, options?: ConfigurationOptions): Promise<CronJobResponse> {
        return this.api.jobsDoneWebCronControllerCreate(param.cronJobCreateRequest,  options).toPromise();
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerDeleteWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerDeleteRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.jobsDoneWebCronControllerDeleteWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerDelete(param: CronJobsApiJobsDoneWebCronControllerDeleteRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.jobsDoneWebCronControllerDelete(param.id,  options).toPromise();
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     * @param param the request object
     */
    public jobsDoneWebCronControllerIndexWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerIndexRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<CronJobsResponse>> {
        return this.api.jobsDoneWebCronControllerIndexWithHttpInfo( options).toPromise();
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     * @param param the request object
     */
    public jobsDoneWebCronControllerIndex(param: CronJobsApiJobsDoneWebCronControllerIndexRequest = {}, options?: ConfigurationOptions): Promise<CronJobsResponse> {
        return this.api.jobsDoneWebCronControllerIndex( options).toPromise();
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerPauseWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerPauseRequest, options?: ConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        return this.api.jobsDoneWebCronControllerPauseWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerPause(param: CronJobsApiJobsDoneWebCronControllerPauseRequest, options?: ConfigurationOptions): Promise<CronJobResponse> {
        return this.api.jobsDoneWebCronControllerPause(param.id,  options).toPromise();
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerResumeWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerResumeRequest, options?: ConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        return this.api.jobsDoneWebCronControllerResumeWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerResume(param: CronJobsApiJobsDoneWebCronControllerResumeRequest, options?: ConfigurationOptions): Promise<CronJobResponse> {
        return this.api.jobsDoneWebCronControllerResume(param.id,  options).toPromise();
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerShowWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerShowRequest, options?: ConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        return this.api.jobsDoneWebCronControllerShowWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerShow(param: CronJobsApiJobsDoneWebCronControllerShowRequest, options?: ConfigurationOptions): Promise<CronJobResponse> {
        return this.api.jobsDoneWebCronControllerShow(param.id,  options).toPromise();
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerUpdateWithHttpInfo(param: CronJobsApiJobsDoneWebCronControllerUpdateRequest, options?: ConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        return this.api.jobsDoneWebCronControllerUpdateWithHttpInfo(param.id, param.cronJobUpdateRequest,  options).toPromise();
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param param the request object
     */
    public jobsDoneWebCronControllerUpdate(param: CronJobsApiJobsDoneWebCronControllerUpdateRequest, options?: ConfigurationOptions): Promise<CronJobResponse> {
        return this.api.jobsDoneWebCronControllerUpdate(param.id, param.cronJobUpdateRequest,  options).toPromise();
    }

}

import { ObservableJobsApi } from "./ObservableAPI";
import { JobsApiRequestFactory, JobsApiResponseProcessor} from "../apis/JobsApi";

export interface JobsApiJobsDoneWebSchedulerControllerDeleteRequest {
    /**
     * Job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof JobsApijobsDoneWebSchedulerControllerDelete
     */
    id: string
}

export interface JobsApiJobsDoneWebSchedulerControllerEnqueueRequest {
    /**
     * Enqueue params
     * @type EnqueueRequest
     * @memberof JobsApijobsDoneWebSchedulerControllerEnqueue
     */
    enqueueRequest: EnqueueRequest
}

export class ObjectJobsApi {
    private api: ObservableJobsApi

    public constructor(configuration: Configuration, requestFactory?: JobsApiRequestFactory, responseProcessor?: JobsApiResponseProcessor) {
        this.api = new ObservableJobsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param param the request object
     */
    public jobsDoneWebSchedulerControllerDeleteWithHttpInfo(param: JobsApiJobsDoneWebSchedulerControllerDeleteRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.jobsDoneWebSchedulerControllerDeleteWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param param the request object
     */
    public jobsDoneWebSchedulerControllerDelete(param: JobsApiJobsDoneWebSchedulerControllerDeleteRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.jobsDoneWebSchedulerControllerDelete(param.id,  options).toPromise();
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param param the request object
     */
    public jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(param: JobsApiJobsDoneWebSchedulerControllerEnqueueRequest, options?: ConfigurationOptions): Promise<HttpInfo<EnqueueResponse>> {
        return this.api.jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(param.enqueueRequest,  options).toPromise();
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param param the request object
     */
    public jobsDoneWebSchedulerControllerEnqueue(param: JobsApiJobsDoneWebSchedulerControllerEnqueueRequest, options?: ConfigurationOptions): Promise<EnqueueResponse> {
        return this.api.jobsDoneWebSchedulerControllerEnqueue(param.enqueueRequest,  options).toPromise();
    }

}

import { ObservableUsersApi } from "./ObservableAPI";
import { UsersApiRequestFactory, UsersApiResponseProcessor} from "../apis/UsersApi";

export interface UsersApiJobsDoneWebUserControllerCreateRequest {
    /**
     * User creation params
     * @type UserCreateRequest
     * @memberof UsersApijobsDoneWebUserControllerCreate
     */
    userCreateRequest: UserCreateRequest
}

export interface UsersApiJobsDoneWebUserControllerListJobsRequest {
    /**
     * Filter by job state
     * Defaults to: undefined
     * @type &#39;available&#39; | &#39;scheduled&#39; | &#39;executing&#39; | &#39;retryable&#39; | &#39;completed&#39; | &#39;discarded&#39; | &#39;cancelled&#39;
     * @memberof UsersApijobsDoneWebUserControllerListJobs
     */
    state?: 'available' | 'scheduled' | 'executing' | 'retryable' | 'completed' | 'discarded' | 'cancelled'
    /**
     * Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;)
     * Defaults to: undefined
     * @type string
     * @memberof UsersApijobsDoneWebUserControllerListJobs
     */
    logicId?: string
}

export interface UsersApiJobsDoneWebUserControllerMeRequest {
}

export interface UsersApiJobsDoneWebUserControllerShowJobRequest {
    /**
     * Job logic_id
     * Defaults to: undefined
     * @type string
     * @memberof UsersApijobsDoneWebUserControllerShowJob
     */
    id: string
}

export interface UsersApiJobsDoneWebUserControllerStatsRequest {
}

export class ObjectUsersApi {
    private api: ObservableUsersApi

    public constructor(configuration: Configuration, requestFactory?: UsersApiRequestFactory, responseProcessor?: UsersApiResponseProcessor) {
        this.api = new ObservableUsersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param param the request object
     */
    public jobsDoneWebUserControllerCreateWithHttpInfo(param: UsersApiJobsDoneWebUserControllerCreateRequest, options?: ConfigurationOptions): Promise<HttpInfo<UserResponse>> {
        return this.api.jobsDoneWebUserControllerCreateWithHttpInfo(param.userCreateRequest,  options).toPromise();
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param param the request object
     */
    public jobsDoneWebUserControllerCreate(param: UsersApiJobsDoneWebUserControllerCreateRequest, options?: ConfigurationOptions): Promise<UserResponse> {
        return this.api.jobsDoneWebUserControllerCreate(param.userCreateRequest,  options).toPromise();
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param param the request object
     */
    public jobsDoneWebUserControllerListJobsWithHttpInfo(param: UsersApiJobsDoneWebUserControllerListJobsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ObanJobsResponse>> {
        return this.api.jobsDoneWebUserControllerListJobsWithHttpInfo(param.state, param.logicId,  options).toPromise();
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param param the request object
     */
    public jobsDoneWebUserControllerListJobs(param: UsersApiJobsDoneWebUserControllerListJobsRequest = {}, options?: ConfigurationOptions): Promise<ObanJobsResponse> {
        return this.api.jobsDoneWebUserControllerListJobs(param.state, param.logicId,  options).toPromise();
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     * @param param the request object
     */
    public jobsDoneWebUserControllerMeWithHttpInfo(param: UsersApiJobsDoneWebUserControllerMeRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<UserResponse>> {
        return this.api.jobsDoneWebUserControllerMeWithHttpInfo( options).toPromise();
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     * @param param the request object
     */
    public jobsDoneWebUserControllerMe(param: UsersApiJobsDoneWebUserControllerMeRequest = {}, options?: ConfigurationOptions): Promise<UserResponse> {
        return this.api.jobsDoneWebUserControllerMe( options).toPromise();
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param param the request object
     */
    public jobsDoneWebUserControllerShowJobWithHttpInfo(param: UsersApiJobsDoneWebUserControllerShowJobRequest, options?: ConfigurationOptions): Promise<HttpInfo<ObanJobResponse>> {
        return this.api.jobsDoneWebUserControllerShowJobWithHttpInfo(param.id,  options).toPromise();
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param param the request object
     */
    public jobsDoneWebUserControllerShowJob(param: UsersApiJobsDoneWebUserControllerShowJobRequest, options?: ConfigurationOptions): Promise<ObanJobResponse> {
        return this.api.jobsDoneWebUserControllerShowJob(param.id,  options).toPromise();
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     * @param param the request object
     */
    public jobsDoneWebUserControllerStatsWithHttpInfo(param: UsersApiJobsDoneWebUserControllerStatsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<UserStatsResponse>> {
        return this.api.jobsDoneWebUserControllerStatsWithHttpInfo( options).toPromise();
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     * @param param the request object
     */
    public jobsDoneWebUserControllerStats(param: UsersApiJobsDoneWebUserControllerStatsRequest = {}, options?: ConfigurationOptions): Promise<UserStatsResponse> {
        return this.api.jobsDoneWebUserControllerStats( options).toPromise();
    }

}
