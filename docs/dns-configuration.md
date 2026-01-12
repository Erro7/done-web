# GitHub Pages 自定义域名 DNS 配置指南

要为您的 GitHub Pages 站点配置自定义域名（例如 `www.yourdomain.com` 或 `yourdomain.com`），请遵循以下步骤。

## 1. 在项目仓库中设置 (Repository Settings)

您可以直接在 GitHub 仓库设置中操作，也可以在项目中添加 `CNAME` 文件。

### 方法 A: 自动添加 (推荐)
我们将会在项目的 `public` 目录下创建一个 `CNAME` 文件。Vite 构建时会自动将其复制到 `dist` 目录。
(请告知您的域名，我为您生成此文件)

### 方法 B: 手动设置
1.  进入 GitHub 仓库页面。
2.  点击 **Settings** (设置) > **Pages** (页面)。
3.  在 **Custom domain** (自定义域名) 输入框中，填入您的域名。
4.  点击 **Save** (保存)。GitHub 会自动检查 DNS 配置。
5.  勾选 **Enforce HTTPS** (强制 HTTPS) 以确保安全访问。

---

## 2. 在域名注册商处配置 DNS (DNS Provider Settings)

登录您的域名管理控制台（如 GoDaddy, Namecheap, 阿里云, 腾讯云等），添加以下记录。

### 顶级域名 (Apex Domain, e.g., `example.com`)
如果您使用的是顶级域名，请添加 **A 记录** 指向 GitHub 的 IP 地址：

| 类型 (Type) | 主机记录 (Host/Name) | 记录值 (Value) | 备注 |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `185.199.108.153` | GitHub Pages IP 1 |
| **A** | `@` | `185.199.109.153` | GitHub Pages IP 2 |
| **A** | `@` | `185.199.110.153` | GitHub Pages IP 3 |
| **A** | `@` | `185.199.111.153` | GitHub Pages IP 4 |

### 子域名 (Subdomain, e.g., `www.example.com` or `blog.example.com`)
如果您使用的是子域名（通常推荐使用 `www`），请添加 **CNAME 记录**：

| 类型 (Type) | 主机记录 (Host/Name) | 记录值 (Value) | 备注 |
| :--- | :--- | :--- | :--- |
| **CNAME** | `www` (或 `blog` 等) | `erro7.github.io` | 指向您的 GitHub 用户域名 |

> **注意**: 如果您同时配置了顶级域名和 `www` 子域名，GitHub Pages 通常会自动处理重定向。建议在 GitHub Pages 设置中填写您希望用户主要访问的那个域名（通常是 `www.example.com`）。

## 3. 验证 (Verification)
DNS 更改传播可能需要几分钟到几小时（通常在 10 分钟内生效）。
配置完成后，在命令行运行 `dig` 或 `nslookup` 检查是否生效：

```bash
# 检查 A 记录
nslookup yourdomain.com

# 检查 CNAME 记录
nslookup www.yourdomain.com
```

一旦 GitHub Pages 设置页面的 "DNS check" 显示为绿色 "DNS check successful"，您的站点即可通过自定义域名访问。
