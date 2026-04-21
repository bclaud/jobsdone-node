import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, PromiseConfigurationOptions, wrapOptions } from '../configuration'
import { PromiseMiddleware, Middleware, PromiseMiddlewareWrapper } from '../middleware';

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
import { ObservableCronJobsApi } from './ObservableAPI';

import { CronJobsApiRequestFactory, CronJobsApiResponseProcessor} from "../apis/CronJobsApi";
export class PromiseCronJobsApi {
    private api: ObservableCronJobsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: CronJobsApiRequestFactory,
        responseProcessor?: CronJobsApiResponseProcessor
    ) {
        this.api = new ObservableCronJobsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param cronJobCreateRequest Cron job params
     */
    public jobsDoneWebCronControllerCreateWithHttpInfo(cronJobCreateRequest: CronJobCreateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerCreateWithHttpInfo(cronJobCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param cronJobCreateRequest Cron job params
     */
    public jobsDoneWebCronControllerCreate(cronJobCreateRequest: CronJobCreateRequest, _options?: PromiseConfigurationOptions): Promise<CronJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerCreate(cronJobCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerDeleteWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<void>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerDeleteWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerDelete(id: string, _options?: PromiseConfigurationOptions): Promise<void> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerDelete(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     */
    public jobsDoneWebCronControllerIndexWithHttpInfo(_options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobsResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerIndexWithHttpInfo(observableOptions);
        return result.toPromise();
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     */
    public jobsDoneWebCronControllerIndex(_options?: PromiseConfigurationOptions): Promise<CronJobsResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerIndex(observableOptions);
        return result.toPromise();
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerPauseWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerPauseWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerPause(id: string, _options?: PromiseConfigurationOptions): Promise<CronJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerPause(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerResumeWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerResumeWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerResume(id: string, _options?: PromiseConfigurationOptions): Promise<CronJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerResume(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerShowWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerShowWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerShow(id: string, _options?: PromiseConfigurationOptions): Promise<CronJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerShow(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param id Cron job logic_id
     * @param cronJobUpdateRequest Cron job update params
     */
    public jobsDoneWebCronControllerUpdateWithHttpInfo(id: string, cronJobUpdateRequest: CronJobUpdateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CronJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerUpdateWithHttpInfo(id, cronJobUpdateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param id Cron job logic_id
     * @param cronJobUpdateRequest Cron job update params
     */
    public jobsDoneWebCronControllerUpdate(id: string, cronJobUpdateRequest: CronJobUpdateRequest, _options?: PromiseConfigurationOptions): Promise<CronJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebCronControllerUpdate(id, cronJobUpdateRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableJobsApi } from './ObservableAPI';

import { JobsApiRequestFactory, JobsApiResponseProcessor} from "../apis/JobsApi";
export class PromiseJobsApi {
    private api: ObservableJobsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: JobsApiRequestFactory,
        responseProcessor?: JobsApiResponseProcessor
    ) {
        this.api = new ObservableJobsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param id Job logic_id
     */
    public jobsDoneWebSchedulerControllerDeleteWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<void>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebSchedulerControllerDeleteWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param id Job logic_id
     */
    public jobsDoneWebSchedulerControllerDelete(id: string, _options?: PromiseConfigurationOptions): Promise<void> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebSchedulerControllerDelete(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param enqueueRequest Enqueue params
     */
    public jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(enqueueRequest: EnqueueRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<EnqueueResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(enqueueRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param enqueueRequest Enqueue params
     */
    public jobsDoneWebSchedulerControllerEnqueue(enqueueRequest: EnqueueRequest, _options?: PromiseConfigurationOptions): Promise<EnqueueResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebSchedulerControllerEnqueue(enqueueRequest, observableOptions);
        return result.toPromise();
    }


}



import { ObservableUsersApi } from './ObservableAPI';

import { UsersApiRequestFactory, UsersApiResponseProcessor} from "../apis/UsersApi";
export class PromiseUsersApi {
    private api: ObservableUsersApi

    public constructor(
        configuration: Configuration,
        requestFactory?: UsersApiRequestFactory,
        responseProcessor?: UsersApiResponseProcessor
    ) {
        this.api = new ObservableUsersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param userCreateRequest User creation params
     */
    public jobsDoneWebUserControllerCreateWithHttpInfo(userCreateRequest: UserCreateRequest, _options?: PromiseConfigurationOptions): Promise<HttpInfo<UserResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerCreateWithHttpInfo(userCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param userCreateRequest User creation params
     */
    public jobsDoneWebUserControllerCreate(userCreateRequest: UserCreateRequest, _options?: PromiseConfigurationOptions): Promise<UserResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerCreate(userCreateRequest, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param [state] Filter by job state
     * @param [logicId] Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;)
     */
    public jobsDoneWebUserControllerListJobsWithHttpInfo(state?: 'available' | 'scheduled' | 'executing' | 'retryable' | 'completed' | 'discarded' | 'cancelled', logicId?: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ObanJobsResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerListJobsWithHttpInfo(state, logicId, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param [state] Filter by job state
     * @param [logicId] Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;)
     */
    public jobsDoneWebUserControllerListJobs(state?: 'available' | 'scheduled' | 'executing' | 'retryable' | 'completed' | 'discarded' | 'cancelled', logicId?: string, _options?: PromiseConfigurationOptions): Promise<ObanJobsResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerListJobs(state, logicId, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     */
    public jobsDoneWebUserControllerMeWithHttpInfo(_options?: PromiseConfigurationOptions): Promise<HttpInfo<UserResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerMeWithHttpInfo(observableOptions);
        return result.toPromise();
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     */
    public jobsDoneWebUserControllerMe(_options?: PromiseConfigurationOptions): Promise<UserResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerMe(observableOptions);
        return result.toPromise();
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param id Job logic_id
     */
    public jobsDoneWebUserControllerShowJobWithHttpInfo(id: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<ObanJobResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerShowJobWithHttpInfo(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param id Job logic_id
     */
    public jobsDoneWebUserControllerShowJob(id: string, _options?: PromiseConfigurationOptions): Promise<ObanJobResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerShowJob(id, observableOptions);
        return result.toPromise();
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     */
    public jobsDoneWebUserControllerStatsWithHttpInfo(_options?: PromiseConfigurationOptions): Promise<HttpInfo<UserStatsResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerStatsWithHttpInfo(observableOptions);
        return result.toPromise();
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     */
    public jobsDoneWebUserControllerStats(_options?: PromiseConfigurationOptions): Promise<UserStatsResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.jobsDoneWebUserControllerStats(observableOptions);
        return result.toPromise();
    }


}



