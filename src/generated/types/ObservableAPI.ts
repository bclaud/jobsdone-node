import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions, mergeConfiguration } from '../configuration'
import type { Middleware } from '../middleware';
import { Observable, of, from } from '../rxjsStub';
import {mergeMap, map} from  '../rxjsStub';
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

import { CronJobsApiRequestFactory, CronJobsApiResponseProcessor} from "../apis/CronJobsApi";
export class ObservableCronJobsApi {
    private requestFactory: CronJobsApiRequestFactory;
    private responseProcessor: CronJobsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: CronJobsApiRequestFactory,
        responseProcessor?: CronJobsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new CronJobsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new CronJobsApiResponseProcessor();
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param cronJobCreateRequest Cron job params
     */
    public jobsDoneWebCronControllerCreateWithHttpInfo(cronJobCreateRequest: CronJobCreateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CronJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerCreate(cronJobCreateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerCreateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).
     * Create cron job
     * @param cronJobCreateRequest Cron job params
     */
    public jobsDoneWebCronControllerCreate(cronJobCreateRequest: CronJobCreateRequest, _options?: ConfigurationOptions): Observable<CronJobResponse> {
        return this.jobsDoneWebCronControllerCreateWithHttpInfo(cronJobCreateRequest, _options).pipe(map((apiResponse: HttpInfo<CronJobResponse>) => apiResponse.data));
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerDeleteWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerDelete(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerDeleteWithHttpInfo(rsp)));
            }));
    }

    /**
     * Permanently deletes a cron job. The job stops scheduling immediately.
     * Delete cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerDelete(id: string, _options?: ConfigurationOptions): Observable<void> {
        return this.jobsDoneWebCronControllerDeleteWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     */
    public jobsDoneWebCronControllerIndexWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<CronJobsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerIndex(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerIndexWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns all cron jobs belonging to the authenticated user.
     * List cron jobs
     */
    public jobsDoneWebCronControllerIndex(_options?: ConfigurationOptions): Observable<CronJobsResponse> {
        return this.jobsDoneWebCronControllerIndexWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<CronJobsResponse>) => apiResponse.data));
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerPauseWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<CronJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerPause(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerPauseWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sets `active = false`. The cron definition is preserved but will not fire until resumed.
     * Pause cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerPause(id: string, _options?: ConfigurationOptions): Observable<CronJobResponse> {
        return this.jobsDoneWebCronControllerPauseWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<CronJobResponse>) => apiResponse.data));
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerResumeWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<CronJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerResume(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerResumeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sets `active = true`. The cron will fire again on the next matching tick.
     * Resume cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerResume(id: string, _options?: ConfigurationOptions): Observable<CronJobResponse> {
        return this.jobsDoneWebCronControllerResumeWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<CronJobResponse>) => apiResponse.data));
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerShowWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<CronJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerShow(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerShowWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a single cron job by logic_id (scoped to the authenticated user).
     * Get cron job
     * @param id Cron job logic_id
     */
    public jobsDoneWebCronControllerShow(id: string, _options?: ConfigurationOptions): Observable<CronJobResponse> {
        return this.jobsDoneWebCronControllerShowWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<CronJobResponse>) => apiResponse.data));
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param id Cron job logic_id
     * @param cronJobUpdateRequest Cron job update params
     */
    public jobsDoneWebCronControllerUpdateWithHttpInfo(id: string, cronJobUpdateRequest: CronJobUpdateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<CronJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebCronControllerUpdate(id, cronJobUpdateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebCronControllerUpdateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates one or more fields of an existing cron job. Only supplied fields are changed.
     * Update cron job
     * @param id Cron job logic_id
     * @param cronJobUpdateRequest Cron job update params
     */
    public jobsDoneWebCronControllerUpdate(id: string, cronJobUpdateRequest: CronJobUpdateRequest, _options?: ConfigurationOptions): Observable<CronJobResponse> {
        return this.jobsDoneWebCronControllerUpdateWithHttpInfo(id, cronJobUpdateRequest, _options).pipe(map((apiResponse: HttpInfo<CronJobResponse>) => apiResponse.data));
    }

}

import { JobsApiRequestFactory, JobsApiResponseProcessor} from "../apis/JobsApi";
export class ObservableJobsApi {
    private requestFactory: JobsApiRequestFactory;
    private responseProcessor: JobsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: JobsApiRequestFactory,
        responseProcessor?: JobsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new JobsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new JobsApiResponseProcessor();
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param id Job logic_id
     */
    public jobsDoneWebSchedulerControllerDeleteWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<void>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebSchedulerControllerDelete(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebSchedulerControllerDeleteWithHttpInfo(rsp)));
            }));
    }

    /**
     * Cancels a one-off job by its logic_id.
     * Cancel a job
     * @param id Job logic_id
     */
    public jobsDoneWebSchedulerControllerDelete(id: string, _options?: ConfigurationOptions): Observable<void> {
        return this.jobsDoneWebSchedulerControllerDeleteWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<void>) => apiResponse.data));
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param enqueueRequest Enqueue params
     */
    public jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(enqueueRequest: EnqueueRequest, _options?: ConfigurationOptions): Observable<HttpInfo<EnqueueResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebSchedulerControllerEnqueue(enqueueRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(rsp)));
            }));
    }

    /**
     * Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 
     * Enqueue a one-off job
     * @param enqueueRequest Enqueue params
     */
    public jobsDoneWebSchedulerControllerEnqueue(enqueueRequest: EnqueueRequest, _options?: ConfigurationOptions): Observable<EnqueueResponse> {
        return this.jobsDoneWebSchedulerControllerEnqueueWithHttpInfo(enqueueRequest, _options).pipe(map((apiResponse: HttpInfo<EnqueueResponse>) => apiResponse.data));
    }

}

import { UsersApiRequestFactory, UsersApiResponseProcessor} from "../apis/UsersApi";
export class ObservableUsersApi {
    private requestFactory: UsersApiRequestFactory;
    private responseProcessor: UsersApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: UsersApiRequestFactory,
        responseProcessor?: UsersApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new UsersApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new UsersApiResponseProcessor();
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param userCreateRequest User creation params
     */
    public jobsDoneWebUserControllerCreateWithHttpInfo(userCreateRequest: UserCreateRequest, _options?: ConfigurationOptions): Observable<HttpInfo<UserResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebUserControllerCreate(userCreateRequest, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebUserControllerCreateWithHttpInfo(rsp)));
            }));
    }

    /**
     * Registers a new user and returns their generated API key.
     * Create user
     * @param userCreateRequest User creation params
     */
    public jobsDoneWebUserControllerCreate(userCreateRequest: UserCreateRequest, _options?: ConfigurationOptions): Observable<UserResponse> {
        return this.jobsDoneWebUserControllerCreateWithHttpInfo(userCreateRequest, _options).pipe(map((apiResponse: HttpInfo<UserResponse>) => apiResponse.data));
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param [state] Filter by job state
     * @param [logicId] Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;)
     */
    public jobsDoneWebUserControllerListJobsWithHttpInfo(state?: 'available' | 'scheduled' | 'executing' | 'retryable' | 'completed' | 'discarded' | 'cancelled', logicId?: string, _options?: ConfigurationOptions): Observable<HttpInfo<ObanJobsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebUserControllerListJobs(state, logicId, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebUserControllerListJobsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).
     * List enqueued jobs
     * @param [state] Filter by job state
     * @param [logicId] Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;)
     */
    public jobsDoneWebUserControllerListJobs(state?: 'available' | 'scheduled' | 'executing' | 'retryable' | 'completed' | 'discarded' | 'cancelled', logicId?: string, _options?: ConfigurationOptions): Observable<ObanJobsResponse> {
        return this.jobsDoneWebUserControllerListJobsWithHttpInfo(state, logicId, _options).pipe(map((apiResponse: HttpInfo<ObanJobsResponse>) => apiResponse.data));
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     */
    public jobsDoneWebUserControllerMeWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<UserResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebUserControllerMe(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebUserControllerMeWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns the authenticated user\'s profile.
     * Get current user
     */
    public jobsDoneWebUserControllerMe(_options?: ConfigurationOptions): Observable<UserResponse> {
        return this.jobsDoneWebUserControllerMeWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<UserResponse>) => apiResponse.data));
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param id Job logic_id
     */
    public jobsDoneWebUserControllerShowJobWithHttpInfo(id: string, _options?: ConfigurationOptions): Observable<HttpInfo<ObanJobResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebUserControllerShowJob(id, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebUserControllerShowJobWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns a single Oban job by logic_id (scoped to the authenticated user).
     * Get enqueued job
     * @param id Job logic_id
     */
    public jobsDoneWebUserControllerShowJob(id: string, _options?: ConfigurationOptions): Observable<ObanJobResponse> {
        return this.jobsDoneWebUserControllerShowJobWithHttpInfo(id, _options).pipe(map((apiResponse: HttpInfo<ObanJobResponse>) => apiResponse.data));
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     */
    public jobsDoneWebUserControllerStatsWithHttpInfo(_options?: ConfigurationOptions): Observable<HttpInfo<UserStatsResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.jobsDoneWebUserControllerStats(_config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.jobsDoneWebUserControllerStatsWithHttpInfo(rsp)));
            }));
    }

    /**
     * Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 
     * Get user stats
     */
    public jobsDoneWebUserControllerStats(_options?: ConfigurationOptions): Observable<UserStatsResponse> {
        return this.jobsDoneWebUserControllerStatsWithHttpInfo(_options).pipe(map((apiResponse: HttpInfo<UserStatsResponse>) => apiResponse.data));
    }

}
