package org.korhan.monithor;

import org.korhan.monithor.data.model.Job;
import org.korhan.monithor.data.model.TagResult;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.test.web.servlet.client.RestTestClient;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class IntegrationTestUtils {

  final static String JOBS_URL = "http://localhost:8888/jobs/";
  final static String TAGS_URL = "http://localhost:8888/tags/";
  final static String CHECK_URL = "http://localhost:8888/check/";

  @Autowired
  private RestTestClient client;

  private static final ParameterizedTypeReference<List<Job>> JOB_LIST = new ParameterizedTypeReference<>() {
  };

  Job createDisabledJobWithTags(String name, boolean result, String... tags) {
    Job job = newJob(name, result, tags);
    job.setDisabled(true);
    return post(JOBS_URL, job);
  }


  Job createJobWithTags(String name, boolean result, String... tags) {
    Job job = newJob(name, result, tags);
    return post(JOBS_URL, job);
  }

  Job newJob(String name, boolean result, String... tags) {
    Job job = new Job();
    job.setIntervalSecs(1);
    job.setUrl("http://korhan.org");
    job.setMatch("testsuccess");
    job.setLastResult(result);
    job.setName(name);
    job.getTags().addAll(Arrays.asList(tags));
    return job;
  }

  List<Job> createJobs(String... names) {
    List jobs = new ArrayList();
    for (String name : names) {
      jobs.add(createJobWithTags(name, true));
    }
    return jobs;
  }

  List<Job> queryTagOrName(String queryString) {
    return client.get().uri(JOBS_URL + "?queryString={q}", queryString)
                 .exchange().expectBody(JOB_LIST).returnResult().getResponseBody();
  }

  List<Job> getByTag(String tag) {
    return client.get().uri(JOBS_URL + "tag/{tag}", tag)
                 .exchange().expectBody(JOB_LIST).returnResult().getResponseBody();
  }

  List<Job> getByName(String name) {
    return client.get().uri(JOBS_URL + "name/{name}", name)
                 .exchange().expectBody(JOB_LIST).returnResult().getResponseBody();
  }

  List<String> getTags() {
    return client.get().uri(TAGS_URL)
                 .exchange().expectBody(new ParameterizedTypeReference<List<String>>() {
                 }).returnResult().getResponseBody();
  }

  TagResult getTagStatus(String tag) {
    return client.get().uri(TAGS_URL + "status/{tag}", tag)
                 .exchange().expectBody(TagResult.class).returnResult().getResponseBody();
  }

  Job check(Job job) {
    return post(CHECK_URL, job);
  }

  void delete(Job job) {
    client.delete().uri(JOBS_URL + "{id}", job.getId()).exchange().expectStatus().isOk();
  }

  void update(Job job) {
    client.put().uri(JOBS_URL + "{id}", job.getId()).body(job).exchange().expectStatus().isOk();
  }

  Job load(Long id) {
    return client.get().uri(JOBS_URL + "{id}", id)
                 .exchange().expectBody(Job.class).returnResult().getResponseBody();
  }

  private Job post(String url, Job job) {
    return client.post().uri(url).body(job)
                 .exchange().expectBody(Job.class).returnResult().getResponseBody();
  }
}
