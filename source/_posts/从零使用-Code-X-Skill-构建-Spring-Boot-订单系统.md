---
title: 从零使用-Code-X-Skill-构建-Spring-Boot-订单系统
date: 2026-05-03 20:00:00
updated: 2026-05-06 11:18:18.684
description: 记录一次从零开始使用 Code X / Codex 在命令行中构建 Spring Boot 订单系统的过程，重点介绍 spring-boot-testing Skill 和 code-reviewer Skill 在测试补充与代码审查中的作用。
categories:
  - AI 工具实践
tags:
  - Codex
  - 后端开发
  - Spring Boot
  - Skill
  - AI 工程
---
{% raw %}
<h2 id="一、写在前面"><a href="#一、写在前面" class="headerlink" title="一、写在前面"></a>一、写在前面</h2><p>最近我尝试用 <strong>Codex</strong> 在命令行中从零构建一个 Spring Boot 后端项目。这个项目并不是为了单纯展示“AI 帮我写了多少代码”，而是想验证一个更实际的问题：</p>
<blockquote>
<p>AI 编程工具能不能参与一个后端项目从需求拆解、代码生成、测试补充到代码审查的完整流程？</p>
</blockquote>
<p>这次实践中，我选择构建一个简易订单系统，业务包括商品查询、用户下单、库存扣减、订单详情查询和订单搜索。技术上涉及 Spring Boot、MySQL、Redis、RabbitMQ、Elasticsearch 等常见后端组件。</p>
<p>整个过程中，我重点使用了两个 Skill：</p>
<ol>
<li><code>spring-boot-testing</code>：用于补充 Spring Boot 测试；</li>
<li><code>code-reviewer</code>：用于对生成代码进行安全性、性能、结构和工程质量审查。</li>
</ol>
<p><img src="/images/skill-overview.png" alt="skill展示"></p>
<hr>
<h2 id="二、为什么要用-Codex？"><a href="#二、为什么要用-Codex？" class="headerlink" title="二、为什么要用 Codex？"></a>二、为什么要用 Codex？</h2><p>传统使用 AI 的方式，更多是“在网页里问问题，然后复制代码到本地”。这种方式虽然方便，但上下文割裂比较明显。</p>
<p>而 Codex 更像一个本地开发 Agent，它可以在当前项目目录中：</p>
<ul>
<li>读取已有代码；</li>
<li>创建新文件；</li>
<li>修改代码；</li>
<li>生成测试；</li>
<li>更新 README；</li>
<li>根据项目上下文持续迭代；</li>
<li>结合 Skill 执行专项任务。</li>
</ul>
<p>也就是说，它不是单纯回答问题，而是能直接参与项目构建。</p>
<p>我的理解是：</p>
<blockquote>
<p>ChatGPT 更像一个问答助手，而 Codex 更像一个能在本地项目中工作的 AI 编程 Agent。</p>
</blockquote>
<hr>
<h2 id="三、Skill-是什么？"><a href="#三、Skill-是什么？" class="headerlink" title="三、Skill 是什么？"></a>三、Skill 是什么？</h2><p>普通 Prompt 是一次性的指令，例如：</p>
<figure class="highlight text"><table><tr><td class="gutter"><pre><span class="line">1</span><br></pre></td><td class="code"><pre><span class="line">请帮我生成一个 Spring Boot 项目。</span><br></pre></td></tr></table></figure>

<p>而 Skill 更像一份可复用的专项工作流，里面包含某一类任务的规则、经验和执行标准。</p>
<p>比如：</p>
<ul>
<li><code>spring-boot-testing</code> 会告诉 AI：Spring Boot 项目应该如何选择测试方式；</li>
<li><code>code-reviewer</code> 会告诉 AI：代码审查时应该关注安全、性能、异常处理、可维护性等问题。</li>
</ul>
<p>所以 Skill 的价值在于：</p>
<blockquote>
<p>让 AI 不只是“泛泛地写代码”，而是按照某个领域的最佳实践执行任务。</p>
</blockquote>
<hr>
<h2 id="四、项目目标：构建一个简易订单系统"><a href="#四、项目目标：构建一个简易订单系统" class="headerlink" title="四、项目目标：构建一个简易订单系统"></a>四、项目目标：构建一个简易订单系统</h2><p>这次项目的目标是构建一个简易电商订单系统，主要包含以下功能：</p>
<ul>
<li>商品初始化；</li>
<li>商品列表查询；</li>
<li>用户下单；</li>
<li>库存扣减；</li>
<li>订单详情查询；</li>
<li>Redis 订单缓存；</li>
<li>RabbitMQ 订单创建事件；</li>
<li>Elasticsearch 订单搜索；</li>
<li>测试补充；</li>
<li>代码审查。</li>
</ul>
<p>整体技术栈如下：</p>
<figure class="highlight text"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br><span class="line">4</span><br><span class="line">5</span><br><span class="line">6</span><br><span class="line">7</span><br><span class="line">8</span><br><span class="line">9</span><br><span class="line">10</span><br><span class="line">11</span><br><span class="line">12</span><br></pre></td><td class="code"><pre><span class="line">Java 17</span><br><span class="line">Spring Boot 3</span><br><span class="line">MyBatis Plus</span><br><span class="line">MySQL</span><br><span class="line">Redis</span><br><span class="line">RabbitMQ</span><br><span class="line">Elasticsearch</span><br><span class="line">Maven</span><br><span class="line">JUnit / Mockito / MockMvc</span><br><span class="line">Code X / Codex</span><br><span class="line">spring-boot-testing Skill</span><br><span class="line">code-reviewer Skill</span><br></pre></td></tr></table></figure>

<hr>
<h2 id="五、系统整体设计思路"><a href="#五、系统整体设计思路" class="headerlink" title="五、系统整体设计思路"></a>五、系统整体设计思路</h2><p>订单系统的核心链路可以概括为：</p>
<figure class="highlight text"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br><span class="line">4</span><br><span class="line">5</span><br><span class="line">6</span><br><span class="line">7</span><br><span class="line">8</span><br><span class="line">9</span><br><span class="line">10</span><br><span class="line">11</span><br><span class="line">12</span><br><span class="line">13</span><br><span class="line">14</span><br><span class="line">15</span><br><span class="line">16</span><br><span class="line">17</span><br></pre></td><td class="code"><pre><span class="line">用户下单</span><br><span class="line">  ↓</span><br><span class="line">校验商品和库存</span><br><span class="line">  ↓</span><br><span class="line">扣减库存</span><br><span class="line">  ↓</span><br><span class="line">创建订单和订单明细</span><br><span class="line">  ↓</span><br><span class="line">MySQL 保存主数据</span><br><span class="line">  ↓</span><br><span class="line">Redis 缓存订单详情</span><br><span class="line">  ↓</span><br><span class="line">RabbitMQ 发送订单创建事件</span><br><span class="line">  ↓</span><br><span class="line">消费者异步同步 Elasticsearch</span><br><span class="line">  ↓</span><br><span class="line">用户通过订单号或搜索条件查询订单</span><br></pre></td></tr></table></figure>

<p>这里我给各个组件做了比较明确的职责划分：</p>
<ul>
<li><strong>MySQL</strong>：订单主数据源，负责事务一致性；</li>
<li><strong>Redis</strong>：缓存订单详情，降低数据库查询压力；</li>
<li><strong>RabbitMQ</strong>：订单创建后的异步事件处理；</li>
<li><strong>Elasticsearch</strong>：订单搜索索引，不参与主交易链路。</li>
</ul>
<hr>
<h2 id="六、CodeX-的使用流程"><a href="#六、CodeX-的使用流程" class="headerlink" title="六、CodeX 的使用流程"></a>六、CodeX 的使用流程</h2><p>这次我没有让 CodeX 一次性生成完整系统，而是采用了分阶段推进的方式。</p>
<h3 id="阶段一：生成基础下单流程"><a href="#阶段一：生成基础下单流程" class="headerlink" title="阶段一：生成基础下单流程"></a>阶段一：生成基础下单流程</h3><p>第一阶段，我让 CodeX 先生成最基础的 Spring Boot 项目，包括：</p>
<ul>
<li><code>pom.xml</code></li>
<li><code>application.yml</code></li>
<li>Controller</li>
<li>Service</li>
<li>Mapper</li>
<li>Entity</li>
<li>DTO</li>
<li>VO</li>
<li>统一响应对象</li>
<li>全局异常处理</li>
<li>SQL 初始化脚本</li>
<li>README 文档</li>
</ul>
<p>这一阶段重点保证：</p>
<ul>
<li>项目结构清晰；</li>
<li>基础接口能跑通；</li>
<li>下单逻辑有事务；</li>
<li>库存不足时能够抛出业务异常。</li>
</ul>
<h3 id="阶段二：接入-Redis、RabbitMQ、Elasticsearch"><a href="#阶段二：接入-Redis、RabbitMQ、Elasticsearch" class="headerlink" title="阶段二：接入 Redis、RabbitMQ、Elasticsearch"></a>阶段二：接入 Redis、RabbitMQ、Elasticsearch</h3><p>基础流程跑通后，再让 CodeX 逐步接入中间件：</p>
<ul>
<li>Redis 用于缓存订单详情；</li>
<li>RabbitMQ 用于发送订单创建事件；</li>
<li>Elasticsearch 用于订单搜索；</li>
<li>Docker Compose 用于本地启动依赖服务。</li>
</ul>
<h3 id="阶段三：使用-spring-boot-testing-Skill-补测试"><a href="#阶段三：使用-spring-boot-testing-Skill-补测试" class="headerlink" title="阶段三：使用 spring-boot-testing Skill 补测试"></a>阶段三：使用 spring-boot-testing Skill 补测试</h3><p>项目生成后，我使用 <code>spring-boot-testing</code> Skill 来补充测试。</p>
<p>这个 Skill 的核心价值是帮助选择合适的测试方式：</p>
<ul>
<li>Controller 层使用 MockMvc；</li>
<li>Service 层使用 JUnit + Mockito；</li>
<li>复杂集成场景可以使用 SpringBootTest；</li>
<li>测试顺序按照“主流程、边界场景、异常场景”组织。</li>
</ul>
<h3 id="阶段四：使用-code-reviewer-Skill-做代码审查"><a href="#阶段四：使用-code-reviewer-Skill-做代码审查" class="headerlink" title="阶段四：使用 code-reviewer Skill 做代码审查"></a>阶段四：使用 code-reviewer Skill 做代码审查</h3><p>测试补充后，我继续使用 <code>code-reviewer</code> Skill 对项目进行审查。</p>
<p>重点审查内容包括：</p>
<ul>
<li>下单事务是否正确；</li>
<li>库存扣减是否存在超卖风险；</li>
<li>MQ 消息是否可能提前发送；</li>
<li>消费者是否具备幂等处理；</li>
<li>Redis 缓存 key 是否合理；</li>
<li>ES 同步失败是否影响主流程；</li>
<li>Controller 是否写了过多业务逻辑；</li>
<li>README 是否完整；</li>
<li>是否存在不必要提交的构建产物。</li>
</ul>
<hr>
<h2 id="七、两个-Skill-分别起到了什么作用？"><a href="#七、两个-Skill-分别起到了什么作用？" class="headerlink" title="七、两个 Skill 分别起到了什么作用？"></a>七、两个 Skill 分别起到了什么作用？</h2><h3 id="1-spring-boot-testing-Skill：测试专家"><a href="#1-spring-boot-testing-Skill：测试专家" class="headerlink" title="1. spring-boot-testing Skill：测试专家"></a>1. spring-boot-testing Skill：测试专家</h3><p><code>spring-boot-testing</code> 的作用是指导 Codex 生成更合理的 Spring Boot 测试。</p>
<p>它不是简单地让 AI “随便写几个测试”，而是会按照 Spring Boot 测试分层来选择方案。</p>
<p>比如：</p>
<figure class="highlight text"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br></pre></td><td class="code"><pre><span class="line">测试 Controller 接口 → 使用 MockMvc</span><br><span class="line">测试 Service 业务逻辑 → 使用 JUnit + Mockito</span><br><span class="line">测试完整应用上下文 → 使用 SpringBootTest</span><br></pre></td></tr></table></figure>

<p>它对我的帮助主要有三个：</p>
<p>第一，补充了测试思路。下单接口不仅要测成功，还要测库存不足、商品不存在、参数异常等场景。</p>
<p>第二，让测试代码更符合 Spring Boot 习惯。Controller 测试不一定要启动完整应用，而是可以使用更轻量的 Web 层测试。</p>
<p>第三，提高项目可信度。如果只是 AI 生成业务代码，可信度并不高；但如果同时补充测试，就更容易验证代码行为。</p>
<h3 id="2-code-reviewer-Skill：代码审查专家"><a href="#2-code-reviewer-Skill：代码审查专家" class="headerlink" title="2. code-reviewer Skill：代码审查专家"></a>2. code-reviewer Skill：代码审查专家</h3><p><code>code-reviewer</code> 的作用是从工程质量角度审查 AI 生成代码。</p>
<p>它重点关注：</p>
<ul>
<li>安全性；</li>
<li>性能；</li>
<li>可维护性；</li>
<li>异常处理；</li>
<li>测试覆盖；</li>
<li>代码结构；</li>
<li>潜在 bug；</li>
<li>配置问题。</li>
</ul>
<p>在订单系统里，我重点让它检查：</p>
<ul>
<li>库存扣减是否会超卖；</li>
<li>MQ 消息是否在事务提交后发送；</li>
<li>Redis 缓存是否有一致性风险；</li>
<li>ES 同步失败是否影响主流程；</li>
<li>消费者是否具备幂等处理；</li>
<li>是否存在硬编码配置；</li>
<li>是否有不应该提交的文件。</li>
</ul>
<p>这个 Skill 的价值在于，它可以把 AI 生成代码中的潜在问题暴露出来，让我再进行人工判断和优化。</p>
<hr>
<h2 id="八、AI-生成代码中暴露出的问题"><a href="#八、AI-生成代码中暴露出的问题" class="headerlink" title="八、AI 生成代码中暴露出的问题"></a>八、AI 生成代码中暴露出的问题</h2><p>这次实践也暴露出一些 AI 生成项目中常见的问题。</p>
<h3 id="1-项目文件需要人工清理"><a href="#1-项目文件需要人工清理" class="headerlink" title="1. 项目文件需要人工清理"></a>1. 项目文件需要人工清理</h3><p>AI 工具生成项目后，可能会把一些不应该提交的文件也放进项目，例如：</p>
<figure class="highlight text"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br><span class="line">4</span><br><span class="line">5</span><br></pre></td><td class="code"><pre><span class="line">target/</span><br><span class="line">.mvn/repository/</span><br><span class="line">IDE 配置文件</span><br><span class="line">日志文件</span><br><span class="line">临时文件</span><br></pre></td></tr></table></figure>

<p>这类文件应该通过 <code>.gitignore</code> 排除。</p>
<h3 id="2-中间件开关设计可能不彻底"><a href="#2-中间件开关设计可能不彻底" class="headerlink" title="2. 中间件开关设计可能不彻底"></a>2. 中间件开关设计可能不彻底</h3><p>项目中虽然可能配置了：</p>
<figure class="highlight yaml"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br></pre></td><td class="code"><pre><span class="line"><span class="attr">redis-enabled:</span> <span class="literal">true</span></span><br><span class="line"><span class="attr">rabbitmq-enabled:</span> <span class="literal">true</span></span><br><span class="line"><span class="attr">elasticsearch-enabled:</span> <span class="literal">true</span></span><br></pre></td></tr></table></figure>

<p>但如果没有使用 <code>@ConditionalOnProperty</code> 控制 Bean 的创建，那么外部中间件没启动时，应用仍可能启动失败。</p>
<h3 id="3-MQ-失败补偿需要继续完善"><a href="#3-MQ-失败补偿需要继续完善" class="headerlink" title="3. MQ 失败补偿需要继续完善"></a>3. MQ 失败补偿需要继续完善</h3><p>如果消费者同步 ES 失败，只是打印日志，那么消息可能已经被确认，后续不会自动重试。</p>
<p>生产环境中更合理的方案是：</p>
<ul>
<li>消费失败重试；</li>
<li>死信队列；</li>
<li>失败任务表；</li>
<li>定时补偿；</li>
<li>ES 索引重建。</li>
</ul>
<h3 id="4-订单号生成还比较基础"><a href="#4-订单号生成还比较基础" class="headerlink" title="4. 订单号生成还比较基础"></a>4. 订单号生成还比较基础</h3><p>Demo 项目可能使用时间戳加随机数生成订单号。</p>
<p>真实分布式环境中，更推荐：</p>
<ul>
<li>雪花算法；</li>
<li>数据库号段模式；</li>
<li>Redis 自增序列；</li>
<li>日期前缀 + 分布式 ID。</li>
</ul>
<h3 id="5-高并发下单还需要更多治理"><a href="#5-高并发下单还需要更多治理" class="headerlink" title="5. 高并发下单还需要更多治理"></a>5. 高并发下单还需要更多治理</h3><p>基础项目中可以用数据库条件扣减库存来避免简单超卖：</p>
<figure class="highlight sql"><table><tr><td class="gutter"><pre><span class="line">1</span><br><span class="line">2</span><br><span class="line">3</span><br><span class="line">4</span><br></pre></td><td class="code"><pre><span class="line"><span class="keyword">UPDATE</span> product</span><br><span class="line"><span class="keyword">SET</span> stock <span class="operator">=</span> stock <span class="operator">-</span> #&#123;quantity&#125;</span><br><span class="line"><span class="keyword">WHERE</span> id <span class="operator">=</span> #&#123;productId&#125;</span><br><span class="line">  <span class="keyword">AND</span> stock <span class="operator">&gt;=</span> #&#123;quantity&#125;</span><br></pre></td></tr></table></figure>

<p>但如果是高并发秒杀场景，还需要继续考虑：</p>
<ul>
<li>Redis 预扣库存；</li>
<li>Lua 原子扣减；</li>
<li>MQ 异步落库；</li>
<li>库存冻结与释放；</li>
<li>订单超时取消；</li>
<li>接口幂等 Token。</li>
</ul>
<hr>
<h2 id="九、我对-AI-编程工具的理解"><a href="#九、我对-AI-编程工具的理解" class="headerlink" title="九、我对 AI 编程工具的理解"></a>九、我对 AI 编程工具的理解</h2><p>通过这次实践，我对 AI 编程工具的理解更加明确了：AI 更适合作为开发过程中的辅助工具，而不是完全替代开发者做技术决策。</p>
<p>在项目生成之后，我使用 <code>code-reviewer</code> Skill 结合 AI 对代码进行审查。它可以帮助我从事务控制、并发安全、缓存一致性、消息队列可靠性、异常处理和代码结构等角度快速发现潜在问题。相比人工从零开始检查，AI 能够提供一个比较系统的审查清单，帮助我提高代码复盘和问题发现的效率。</p>
<p>但 AI 给出的审查建议并不等于最终修改方案。比如它可能会建议增加 RabbitMQ 死信队列、接口幂等 Token、ES 同步失败补偿、Redis 降级策略等内容。这些建议是否需要立即实现，还是先写入后续优化计划，需要开发者根据项目阶段、业务复杂度和实际风险来判断。</p>
<p>所以我认为，AI 的作用是帮助我们更快地生成代码、更全面地发现问题，并提供优化方向；而开发者的作用是判断这些建议是否合理、是否必要，以及应该以什么优先级落地。换句话说，AI 可以辅助代码审查，但最终的工程取舍和风险控制，仍然需要人来完成。</p>
<hr>
<h2 id="十、后续优化方向"><a href="#十、后续优化方向" class="headerlink" title="十、后续优化方向"></a>十、后续优化方向</h2><p>这个项目后续还可以继续完善：</p>
<ol>
<li>增加 <code>.gitignore</code>，排除构建产物和本地依赖缓存；</li>
<li>Redis、RabbitMQ、ES 组件改成 <code>@ConditionalOnProperty</code> 条件装配；</li>
<li>RabbitMQ 增加重试队列和死信队列；</li>
<li>ES 同步失败增加补偿任务；</li>
<li>订单号生成改为雪花算法；</li>
<li>下单接口增加 requestId 或 token 幂等；</li>
<li>增加订单超时取消和库存释放；</li>
<li>搜索接口增加分页、排序和时间范围过滤；</li>
<li>README 增加架构图和面试讲解版本；</li>
<li>补充更多集成测试和异常测试。</li>
</ol>
<hr>
<h2 id="十一、总结"><a href="#十一、总结" class="headerlink" title="十一、总结"></a>十一、总结</h2><p>这次实践最大的收获不是“AI 帮我写了一个订单系统”，而是我更清楚地理解了 AI 编程工具在真实开发流程中的位置。</p>
<p>它可以提高效率，但不能替代工程判断。</p>
<p>它可以生成代码，但不能自动保证系统可靠。</p>
<p>它可以辅助测试和审查，但最终仍需要开发者理解业务链路和技术风险。</p>
<p>我认为比较合理的使用方式是：</p>
<blockquote>
<p>把重复性工作交给 AI，把关键风险判断留给自己。</p>
</blockquote>
{% endraw %}
