# 《Distributed Systems with Node.js》Learning Notes



## 1. Profiles

![Distributed Systems with Node.js](assets/cover.png)

|         **Title**         | **Distributed Systems with Node.js** [ISBN: 978-1492077299] |
| :-----------------------: | :---------------------------------------------------------: |
|        **中译本**         |      **《Node.js 实战：分布式系统中的后端服务开发》**       |
|        **Author**         |                    **Thomas Hunter II**                     |
|      **Publication**      |                    **OReilly, 2020.11**                     |
|         **Pages**         |                           **377**                           |
|     **Original Repo**     |       `https://github.com/tlhunter/distributed-node`        |
| **Original node version** |                   `v12.20.0` (2020/11/24)                   |
|   **DIY node version**    |                    `v26.5.0` (2026/7/8)                     |

> **Introduction**
>
> - Many companies, from startups to Fortune 500 companies alike, use `Node.js` to build performant backend services. And engineers love `Node.js` for its approachable API and familiar syntax. Backed by the world's largest package repository, Node's enterprise foothold is only expected to grow.
>   从初创公司到《财富》500 强企业，许多公司都使用 `Node.js` 来构建高性能的后端服务。工程师们之所以青睐 Node.js，正是因为它易于上手的 API 和熟悉的语法。凭借全球最大的包仓库作为后盾，`Node.js` 在企业领域的地位预计将持续扩大。
>
>   In this hands-on guide, author **Thomas Hunter II** proves that `Node.js` is just as capable as traditional enterprise platforms for building services that are observable, scalable, and resilient. Intermediate to advanced `Node.js` developers will find themselves integrating application code with a breadth of tooling from each layer of a modern service stack.
>   在这本实践指南中，作者托马斯·亨特二世（**Thomas Hunter II**）证明，`Node.js` 在构建可观测、可扩展且具有弹性的服务方面，与传统企业级平台同样得心应手。中高级 `Node.js` 开发者将学会如何将应用代码与现代服务栈中的各级各类工具进行集成。
>
>   - Learn why running redundant copies of the same `Node.js` service is necessary
>     了解为何需要运行同一 `Node.js` 服务的冗余副本
>   - Know which protocol to choose, depending on the situation
>     根据具体情况，知道该选择哪种协议
>   - Fine-tune your application containers for use in production
>     针对生产环境对应用容器进行微调
>   - Track down errors in a distributed setting to determine which service is at fault
>     在分布式环境中排查错误，以确定是哪项服务出现了故障
>   - Simplify app code and increase performance by offloading work to a reverse proxy
>     通过将工作分流到反向代理，简化应用代码以提升性能
>   - Build dashboards to monitor service health and throughput
>     构建仪表盘来监控服务状态和吞吐量
>   - Find out why so many different tools are required when operating in an enterprise environment
>     了解为何在企业环境中开展工作时需要使用如此多的不同工具



## 2. Outlines

Status available：:heavy_check_mark: (Completed) | :hourglass_flowing_sand: (Working) | :no_entry: (Not Started) | :orange_book: (Finish reading)

| No.  |                  Chapter Title                  |          Status          |
| :--: | :---------------------------------------------: | :----------------------: |
| Ch01 |    [Why distributed?](./notes/Ch01/ch01.md)     |    :heavy_check_mark:    |
| Ch02 |        [Protocols](./notes/Ch02/ch02.md)        | :hourglass_flowing_sand: |
| Ch03 |         [Scaling](./notes/Ch03/ch03.md)         |        :no_entry:        |
| Ch04 |      [Observability](./notes/Ch04/ch04.md)      |        :no_entry:        |
| Ch05 |       [Containers](./notes/Ch05/ch05.md)        |        :no_entry:        |
| Ch06 |       [Deployments](./notes/Ch06/ch06.md)       |        :no_entry:        |
| Ch07 | [Container Orchestration](./notes/Ch07/ch07.md) |        :no_entry:        |
| Ch08 |       [Resilience](./notes/Ch08/ch08.md)        |        :no_entry:        |
| Ch09 | [Distributed Primitives](./notes/Ch09/ch09.md)  |        :no_entry:        |
| Ch10 |        [Security](./notes/Ch10/ch10.md)         |        :no_entry:        |



Powershell script for generating markdown files in batch:

```powershell
# Create 10 empty markdown files named Ch##/ch##.md with individual code folders:
1..10 | %{ $n=$_; $c="Ch$('{0:D2}'-f$n)"; mkdir $c,$c/code -Force|Out-Null; ni "$c/ch$('{0:D2}'-f$n).md" -Force|Out-Null }
```

 

