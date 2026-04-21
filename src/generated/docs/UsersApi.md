# .UsersApi

All URIs are relative to *https://jobsdone.claudlabs.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**jobsDoneWebUserControllerCreate**](UsersApi.md#jobsDoneWebUserControllerCreate) | **POST** /api/users | Create user
[**jobsDoneWebUserControllerListJobs**](UsersApi.md#jobsDoneWebUserControllerListJobs) | **GET** /api/jobs | List enqueued jobs
[**jobsDoneWebUserControllerMe**](UsersApi.md#jobsDoneWebUserControllerMe) | **GET** /api/users/me | Get current user
[**jobsDoneWebUserControllerShowJob**](UsersApi.md#jobsDoneWebUserControllerShowJob) | **GET** /api/jobs/{id} | Get enqueued job
[**jobsDoneWebUserControllerStats**](UsersApi.md#jobsDoneWebUserControllerStats) | **GET** /api/users/me/stats | Get user stats


# **jobsDoneWebUserControllerCreate**
> UserResponse jobsDoneWebUserControllerCreate(userCreateRequest)

Registers a new user and returns their generated API key.

### Example


```typescript
import { createConfiguration, UsersApi } from '';
import type { UsersApiJobsDoneWebUserControllerCreateRequest } from '';

const configuration = createConfiguration();
const apiInstance = new UsersApi(configuration);

const request: UsersApiJobsDoneWebUserControllerCreateRequest = {
    // User creation params
  userCreateRequest: {
    name: "name_example",
  },
};

const data = await apiInstance.jobsDoneWebUserControllerCreate(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userCreateRequest** | **UserCreateRequest**| User creation params |


### Return type

**UserResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | User created |  -  |
**422** | Validation errors |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebUserControllerListJobs**
> ObanJobsResponse jobsDoneWebUserControllerListJobs()

Returns all Oban jobs belonging to the authenticated user. Supports filtering by logic_id (SQL LIKE pattern).

### Example


```typescript
import { createConfiguration, UsersApi } from '';
import type { UsersApiJobsDoneWebUserControllerListJobsRequest } from '';

const configuration = createConfiguration();
const apiInstance = new UsersApi(configuration);

const request: UsersApiJobsDoneWebUserControllerListJobsRequest = {
    // Filter by job state (optional)
  state: "available",
    // Filter by logic_id using SQL LIKE pattern (e.g. \'send_message_%\') (optional)
  logicId: "logic_id_example",
};

const data = await apiInstance.jobsDoneWebUserControllerListJobs(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **state** | [**&#39;available&#39; | &#39;scheduled&#39; | &#39;executing&#39; | &#39;retryable&#39; | &#39;completed&#39; | &#39;discarded&#39; | &#39;cancelled&#39;**]**Array<&#39;available&#39; &#124; &#39;scheduled&#39; &#124; &#39;executing&#39; &#124; &#39;retryable&#39; &#124; &#39;completed&#39; &#124; &#39;discarded&#39; &#124; &#39;cancelled&#39;>** | Filter by job state | (optional) defaults to undefined
 **logicId** | [**string**] | Filter by logic_id using SQL LIKE pattern (e.g. \&#39;send_message_%\&#39;) | (optional) defaults to undefined


### Return type

**ObanJobsResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of jobs |  -  |
**401** | Invalid or missing API key |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebUserControllerMe**
> UserResponse jobsDoneWebUserControllerMe()

Returns the authenticated user\'s profile.

### Example


```typescript
import { createConfiguration, UsersApi } from '';

const configuration = createConfiguration();
const apiInstance = new UsersApi(configuration);

const request = {};

const data = await apiInstance.jobsDoneWebUserControllerMe(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters
This endpoint does not need any parameter.


### Return type

**UserResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Current user |  -  |
**401** | Invalid or missing API key |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebUserControllerShowJob**
> ObanJobResponse jobsDoneWebUserControllerShowJob()

Returns a single Oban job by logic_id (scoped to the authenticated user).

### Example


```typescript
import { createConfiguration, UsersApi } from '';
import type { UsersApiJobsDoneWebUserControllerShowJobRequest } from '';

const configuration = createConfiguration();
const apiInstance = new UsersApi(configuration);

const request: UsersApiJobsDoneWebUserControllerShowJobRequest = {
    // Job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebUserControllerShowJob(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Job logic_id | defaults to undefined


### Return type

**ObanJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Job details |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebUserControllerStats**
> UserStatsResponse jobsDoneWebUserControllerStats()

Returns overall job success rates plus a per-cron breakdown.  `success_rate` is `completed / (completed + discarded)`, or `null` when no terminal jobs exist yet. 

### Example


```typescript
import { createConfiguration, UsersApi } from '';

const configuration = createConfiguration();
const apiInstance = new UsersApi(configuration);

const request = {};

const data = await apiInstance.jobsDoneWebUserControllerStats(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters
This endpoint does not need any parameter.


### Return type

**UserStatsResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | User stats |  -  |
**401** | Invalid or missing API key |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


