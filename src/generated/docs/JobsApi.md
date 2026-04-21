# .JobsApi

All URIs are relative to *https://jobsdone.claudlabs.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**jobsDoneWebSchedulerControllerDelete**](JobsApi.md#jobsDoneWebSchedulerControllerDelete) | **DELETE** /api/jobs/{id} | Cancel a job
[**jobsDoneWebSchedulerControllerEnqueue**](JobsApi.md#jobsDoneWebSchedulerControllerEnqueue) | **POST** /api/enqueue | Enqueue a one-off job


# **jobsDoneWebSchedulerControllerDelete**
> void jobsDoneWebSchedulerControllerDelete()

Cancels a one-off job by its logic_id.

### Example


```typescript
import { createConfiguration, JobsApi } from '';
import type { JobsApiJobsDoneWebSchedulerControllerDeleteRequest } from '';

const configuration = createConfiguration();
const apiInstance = new JobsApi(configuration);

const request: JobsApiJobsDoneWebSchedulerControllerDeleteRequest = {
    // Job logic_id
  id: "id_example",
};

const data = await apiInstance.jobsDoneWebSchedulerControllerDelete(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | [**string**] | Job logic_id | defaults to undefined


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
**204** | Job cancelled |  -  |
**401** | Invalid or missing API key |  -  |
**404** | Job not found |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **jobsDoneWebSchedulerControllerEnqueue**
> EnqueueResponse jobsDoneWebSchedulerControllerEnqueue(enqueueRequest)

Enqueues a one-off webhook job via Oban. The job is idempotent based on `logic_id` — if a job with the same logic_id already exists for this user, the existing job is returned. 

### Example


```typescript
import { createConfiguration, JobsApi } from '';
import type { JobsApiJobsDoneWebSchedulerControllerEnqueueRequest } from '';

const configuration = createConfiguration();
const apiInstance = new JobsApi(configuration);

const request: JobsApiJobsDoneWebSchedulerControllerEnqueueRequest = {
    // Enqueue params
  enqueueRequest: {
    description: {},
    logicId: "logicId_example",
    schedulerOpts: {
      maxAttempts: 1,
      priority: 0,
      queue: "queue_example",
      scheduleIn: 1,
      tags: [
        "tags_example",
      ],
    },
  },
};

const data = await apiInstance.jobsDoneWebSchedulerControllerEnqueue(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **enqueueRequest** | **EnqueueRequest**| Enqueue params |


### Return type

**EnqueueResponse**

### Authorization

[ApiKey](README.md#ApiKey)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Job enqueued |  -  |
**400** | Missing logic_id |  -  |
**401** | Invalid or missing API key |  -  |
**422** | Validation errors |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


