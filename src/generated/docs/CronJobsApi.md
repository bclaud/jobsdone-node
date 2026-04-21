# .CronJobsApi

All URIs are relative to *https://jobsdone.claudlabs.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**jobsDoneWebCronControllerCreate**](CronJobsApi.md#jobsDoneWebCronControllerCreate) | **POST** /api/crons | Create cron job
[**jobsDoneWebCronControllerDelete**](CronJobsApi.md#jobsDoneWebCronControllerDelete) | **DELETE** /api/crons/{id} | Delete cron job
[**jobsDoneWebCronControllerIndex**](CronJobsApi.md#jobsDoneWebCronControllerIndex) | **GET** /api/crons | List cron jobs
[**jobsDoneWebCronControllerPause**](CronJobsApi.md#jobsDoneWebCronControllerPause) | **PATCH** /api/crons/{id}/pause | Pause cron job
[**jobsDoneWebCronControllerResume**](CronJobsApi.md#jobsDoneWebCronControllerResume) | **PATCH** /api/crons/{id}/resume | Resume cron job
[**jobsDoneWebCronControllerShow**](CronJobsApi.md#jobsDoneWebCronControllerShow) | **GET** /api/crons/{id} | Get cron job
[**jobsDoneWebCronControllerUpdate**](CronJobsApi.md#jobsDoneWebCronControllerUpdate) | **PATCH** /api/crons/{id} | Update cron job


# **jobsDoneWebCronControllerCreate**
> CronJobResponse jobsDoneWebCronControllerCreate(cronJobCreateRequest)

Creates a new persisted cron job. The job starts scheduling immediately if `active` is true (default).

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerCreateRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerCreateRequest = {
    // Cron job params
  cronJobCreateRequest: {
    body: {},
    cronExpression: "cronExpression_example",
    logicId: "logicId_example",
    maxAttempts: 3,
    name: "name_example",
    webhookUrl: "webhookUrl_example",
  },
};

const data = await apiInstance.jobsDoneWebCronControllerCreate(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **cronJobCreateRequest** | **CronJobCreateRequest**| Cron job params |


### Return type

**CronJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Cron job created |  -  |
**401** | Invalid or missing API key |  -  |
**422** | Validation errors |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerDelete**
> void jobsDoneWebCronControllerDelete()

Permanently deletes a cron job. The job stops scheduling immediately.

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerDeleteRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerDeleteRequest = {
    // Cron job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebCronControllerDelete(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Cron job logic_id | defaults to undefined


### Return type

**void**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | Cron job deleted |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Cron job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerIndex**
> CronJobsResponse jobsDoneWebCronControllerIndex()

Returns all cron jobs belonging to the authenticated user.

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request = {};

const data = await apiInstance.jobsDoneWebCronControllerIndex(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters
This endpoint does not need any parameter.


### Return type

**CronJobsResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | List of cron jobs |  -  |
**401** | Invalid or missing API key |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerPause**
> CronJobResponse jobsDoneWebCronControllerPause()

Sets `active = false`. The cron definition is preserved but will not fire until resumed.

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerPauseRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerPauseRequest = {
    // Cron job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebCronControllerPause(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Cron job logic_id | defaults to undefined


### Return type

**CronJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cron job paused |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Cron job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerResume**
> CronJobResponse jobsDoneWebCronControllerResume()

Sets `active = true`. The cron will fire again on the next matching tick.

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerResumeRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerResumeRequest = {
    // Cron job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebCronControllerResume(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Cron job logic_id | defaults to undefined


### Return type

**CronJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cron job resumed |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Cron job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerShow**
> CronJobResponse jobsDoneWebCronControllerShow()

Returns a single cron job by logic_id (scoped to the authenticated user).

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerShowRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerShowRequest = {
    // Cron job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebCronControllerShow(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Cron job logic_id | defaults to undefined


### Return type

**CronJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cron job |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Cron job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebCronControllerUpdate**
> CronJobResponse jobsDoneWebCronControllerUpdate(cronJobUpdateRequest)

Updates one or more fields of an existing cron job. Only supplied fields are changed.

### Example


```typescript
import { createConfiguration, CronJobsApi } from '';
import type { CronJobsApiJobsDoneWebCronControllerUpdateRequest } from '';

const configuration = createConfiguration();
const apiInstance = new CronJobsApi(configuration);

const request: CronJobsApiJobsDoneWebCronControllerUpdateRequest = {
    // Cron job logic_id
  id: "id_example",
    // Cron job update params
  cronJobUpdateRequest: {
    active: true,
    body: {},
    cronExpression: "cronExpression_example",
    maxAttempts: 1,
    name: "name_example",
    webhookUrl: "webhookUrl_example",
  },
};

const data = await apiInstance.jobsDoneWebCronControllerUpdate(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **cronJobUpdateRequest** | **CronJobUpdateRequest**| Cron job update params |
 **id** | [**string**] | Cron job logic_id | defaults to undefined


### Return type

**CronJobResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Cron job updated |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Cron job not found |  -  |
**422** | Validation errors |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


