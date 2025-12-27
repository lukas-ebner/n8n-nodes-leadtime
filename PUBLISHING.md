# npm Publication Checklist

## ✅ Pre-Publication Checklist

### Package Configuration
- [x] `package.json` updated with correct metadata
- [x] Version set to `0.1.0`
- [x] Author information correct (`Lukas Ebner <lukas@leadtime.de>`)
- [x] Repository URL: `https://github.com/LukasEbner/n8n-nodes-leadtime`
- [x] Keywords optimized for npm search
- [x] `main` points to `dist/index.js`
- [x] `files` array includes `dist`, `README.md`, `LICENSE`
- [x] `engines.node` set to `>=18.0.0`
- [x] `peerDependencies` includes `n8n-workflow >=1.0.0`

### Documentation
- [x] `README.md` in English
- [x] `LICENSE` file (MIT License)
- [x] `CHANGELOG.md` created
- [x] `.npmignore` configured to exclude source files

### Code Quality
- [x] TypeScript compilation successful (`npm run build`)
- [x] No TypeScript errors
- [x] Credentials description in English
- [x] Node description in English
- [x] Icon file (`leadtime.svg`) in dist

### Build Output
- [x] `dist/` folder exists
- [x] `dist/credentials/LeadtimeApi.credentials.js` ✓
- [x] `dist/nodes/Leadtime/Leadtime.node.js` ✓
- [x] `dist/nodes/Leadtime/leadtime.svg` ✓

---

## 📋 Publication Steps

### 1. Final Verification

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Build
npm run build

# Check what will be published
npm pack --dry-run
```

### 2. Test Locally (Optional but Recommended)

```bash
# Link package
npm link

# In another terminal (n8n test environment)
cd ~/.n8n/custom
npm link n8n-nodes-leadtime

# Start n8n
n8n start

# Test:
# 1. Create Leadtime API credential
# 2. Add Leadtime node to workflow
# 3. Test at least 3 operations
```

### 3. Login to npm

```bash
npm login
# Enter credentials when prompted
```

### 4. Dry Run

```bash
# See what will be published
npm publish --dry-run
```

**Expected output:**
- Should show package size < 1MB
- Should include only dist/, README.md, LICENSE
- Should NOT include source .ts files, node_modules, etc.

### 5. Publish

```bash
# Publish to npm registry
npm publish --access public
```

### 6. Verify Publication

```bash
# Check on npm
open https://www.npmjs.com/package/n8n-nodes-leadtime

# Test installation
cd /tmp
mkdir test-install
cd test-install
npm init -y
npm install n8n-nodes-leadtime
```

---

## 🚀 Post-Publication

### GitHub Repository

1. **Create GitHub Repository:**
   ```bash
   # If not already created
   git init
   git add .
   git commit -m "Initial release: v0.1.0"
   git branch -M main
   git remote add origin https://github.com/LukasEbner/n8n-nodes-leadtime.git
   git push -u origin main
   ```

2. **Create Release:**
   - Go to GitHub → Releases → New Release
   - Tag: `v0.1.0`
   - Title: `v0.1.0 - Initial Release`
   - Description: Copy from CHANGELOG.md

3. **Add Topics:**
   - n8n
   - n8n-community-node
   - leadtime
   - erp
   - workflow-automation

### n8n Community Node Registry

1. Submit to n8n Community Nodes list:
   - https://docs.n8n.io/integrations/community-nodes/
   - Create PR to add node to official list

2. Announce in n8n Community Forum:
   - https://community.n8n.io
   - Category: "Share a workflow or integration"

### Documentation

1. Add npm badge to README:
   ```markdown
   ![npm](https://img.shields.io/npm/v/n8n-nodes-leadtime)
   ![downloads](https://img.shields.io/npm/dm/n8n-nodes-leadtime)
   ```

2. Update Leadtime Documentation:
   - Add n8n integration page
   - Link to npm package

---

## 🔄 Future Updates

### Version Bump Workflow

```bash
# Patch (0.1.0 → 0.1.1)
npm version patch

# Minor (0.1.0 → 0.2.0)
npm version minor

# Major (0.1.0 → 1.0.0)
npm version major

# Publish
git push --follow-tags
npm publish
```

### Update Checklist

- [ ] Update CHANGELOG.md
- [ ] Update version in package.json
- [ ] Run tests
- [ ] Build successfully
- [ ] Create git tag
- [ ] Push to GitHub
- [ ] Publish to npm
- [ ] Create GitHub release

---

## 📊 Package Info

**Package Name:** `n8n-nodes-leadtime`  
**Version:** `0.1.0`  
**License:** MIT  
**Author:** Lukas Ebner / Leadtime Labs GmbH  
**Registry:** https://www.npmjs.com/package/n8n-nodes-leadtime  
**Repository:** https://github.com/LukasEbner/n8n-nodes-leadtime  

**Size:** ~500KB (compiled)  
**Dependencies:** None (only peerDependency: n8n-workflow)  
**Node Version:** >=18.0.0  

---

## ⚠️ Important Notes

1. **Credentials Security:** Never commit API tokens or credentials
2. **Breaking Changes:** Always major version bump for breaking changes
3. **Deprecation:** Announce deprecations at least one version in advance
4. **Support:** Monitor GitHub issues and npm support requests
5. **Testing:** Always test in a real n8n instance before publishing

---

## 🆘 Troubleshooting

### "npm ERR! 403 Forbidden"
- Ensure you're logged in: `npm whoami`
- Check package name isn't taken: `npm info n8n-nodes-leadtime`

### "Module not found" after installation
- Check `main` field in package.json
- Verify dist/ files are included
- Check .npmignore isn't excluding dist/

### Node doesn't appear in n8n
- Restart n8n after installation
- Check n8n.nodes path in package.json
- Verify credentials path

---

**Last Updated:** 2024-12-27  
**Status:** ✅ Ready for Publication

