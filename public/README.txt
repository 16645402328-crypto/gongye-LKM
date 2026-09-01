# 静态资源文件夹 / Public Static Assets Folder

您可以直接将您的图片文件（如 avatar.jpg, project1.png 等）通过左侧文件树上传到当前文件夹（public）中。

在网站代码中引用这些图片时，您可以使用绝对路径，例如：
- 如果您上传了 `/public/avatar.jpg`，在代码中可以直接使用 `"/avatar.jpg"` 路径。
- 如果您上传了 `/public/project1.png`，在代码中可以直接使用 `"/project1.png"` 路径。

---

# How to use this folder:
You can upload your image files directly into this "public" folder.
In the code (e.g., in `src/data.ts`), reference them like this:
- `/public/avatar.jpg` -> `"/avatar.jpg"`
- `/public/project1.png` -> `"/project1.png"`
