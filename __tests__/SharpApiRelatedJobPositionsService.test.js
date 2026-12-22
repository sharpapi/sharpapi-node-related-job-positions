const { SharpApiRelatedJobPositionsService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiRelatedJobPositionsService', () => {
  const response = { data: { status_url: 'https://sharpapi.com/api/v1/hr/related_job_positions/job/status/abc' } };

  test('posts the name to /hr/related_job_positions and returns the status URL', async () => {
    const service = new SharpApiRelatedJobPositionsService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.relatedJobPositions('Flutter Mobile Developer');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/related_job_positions', { content: 'Flutter Mobile Developer' });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the optional parameters under their API field names', async () => {
    const service = new SharpApiRelatedJobPositionsService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    await service.relatedJobPositions('Flutter Mobile Developer', 'German', 5);

    expect(makeRequest).toHaveBeenCalledWith('POST', '/hr/related_job_positions', {
      content: 'Flutter Mobile Developer',
      language: 'German',
      max_quantity: 5,
    });
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiRelatedJobPositionsService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-related-job-positions/${version}`);
  });
});
