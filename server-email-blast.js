require('dotenv').config();
const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.urlencoded({ extended: true }));

app.post('/send-blast', upload.fields([
  { name: 'csv' }, { name: 'logo' }, { name: 'product' }
]), async (req, res) => {
  try {
    const emails = [];
    const csvFilePath = req.files['csv'][0].path;

    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', row => {
          const email = row[Object.keys(row)[0]];
          const receiveMarketing = row[Object.keys(row)[1]];
          if (email && receiveMarketing === '1' && email.includes('@')) {
            emails.push(email.trim());
          }
        })
        .on('end', resolve)
        .on('error', reject);
    });

    if (!emails.length) return res.send('No valid emails found.');

    const messageText = req.body.message || '';
    const logoPath = req.files['logo'][0].path;
    const productPath = req.files['product'][0].path;
    const productLink = req.body.productLink || null;




    const productFilename = path.basename(productPath);
    const productImageUrl = `${req.protocol}://${req.get('host')}/uploads/${productFilename}`;

    const productImageHtml = productLink
      ? `<a href="${productLink}" target="_blank"><img src="${productImageUrl}" style="max-width:100%;margin-top:10px;" /></a>`
      : `<img src="${productImageUrl}" style="max-width:100%;margin-top:10px;" />`;

  const html = `
<div style="text-align:center;max-width:600px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;">

  <img src="cid:logo" style="max-width:200px;" />

  <h2 style="color:#0078a0;">${messageText}</h2>

  ${productImageHtml}

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;table-layout:fixed;margin:24px auto 12px auto;">
    <tr>
      <td width="20%" align="center" valign="middle" style="padding:4px;">
        <a href="https://hatteras-island.com/apparel/" style="display:block;text-decoration:none;" target="_blank">
          <img src="https://cdn11.bigcommerce.com/s-1q7ziyvjej/images/stencil/500x659/products/7366/39968/fandf-inshore-camo-chasing-metal-hooded-wicking__99895.1797538109.jpg?c=1" alt="F&amp;F Inshore Camo Chasing Metal Hooded Wicking" width="110" style="display:block;width:100%;max-width:110px;height:auto;margin:0 auto;border:0;" />
        </a>
      </td>
      <td width="20%" align="center" valign="middle" style="padding:4px;">
        <a href="https://hatteras-island.com/rods/" style="display:block;text-decoration:none;" target="_blank">
          <img src="https://cdn11.bigcommerce.com/s-1q7ziyvjej/images/stencil/1280x1280/products/6084/38395/ninja-tackle-ninja-tackle-133-dagger-bomber-surf-rod__62847.1791918814.jpg?c=1" alt="Ninja Tackle Dagger Bomber surf rod handle and reel seat" width="110" style="display:block;width:100%;max-width:110px;height:auto;margin:0 auto;border:0;" />
        </a>
      </td>
      <td width="20%" align="center" valign="middle" style="padding:4px;">
        <a href="https://hatteras-island.com/reels/" style="display:block;text-decoration:none;" target="_blank">
          <img src="https://cdn11.bigcommerce.com/s-1q7ziyvjej/images/stencil/500x659/products/5283/35986/penn-fishing-tackle-penn-fathom-ii-star-drag-conventional-reel__81763.1789324872.jpg?c=1" alt="Penn Fathom II Star Drag Conventional Reel" width="110" style="display:block;width:100%;max-width:110px;height:auto;margin:0 auto;border:0;" />
        </a>
      </td>
      <td width="20%" align="center" valign="middle" style="padding:4px;">
        <a href="https://hatteras-island.com/tools/" style="display:block;text-decoration:none;" target="_blank">
          <img src="https://cdn11.bigcommerce.com/s-1q7ziyvjej/images/stencil/500x659/products/5548/39418/sord-fishing-products-knives__77918.1797106140.jpg?c=1" alt="SORD fishing knife" width="110" style="display:block;width:100%;max-width:110px;height:auto;margin:0 auto;border:0;" />
        </a>
      </td>
      <td width="20%" align="center" valign="middle" style="padding:4px;">
        <a href="https://hatteras-island.com/fishing-accessories/" style="display:block;text-decoration:none;" target="_blank">
          <img src="https://cdn11.bigcommerce.com/s-1q7ziyvjej/images/stencil/1280x1280/products/5048/40272/anglers-fish-n-mate-surf-mate-692-10-rod-cooler-rack__56339.1798403059.jpg?c=1" alt="Surf-Mate 692 10-Rod Cooler Rack" width="110" style="display:block;width:100%;max-width:110px;height:auto;margin:0 auto;border:0;" />
        </a>
      </td>
    </tr>
    <tr>
      <td width="20%" align="center" valign="top" style="padding:6px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;">
        <a href="https://hatteras-island.com/apparel/" style="color:#0078a0;text-decoration:none;" target="_blank">APPAREL</a>
      </td>
      <td width="20%" align="center" valign="top" style="padding:6px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;">
        <a href="https://hatteras-island.com/rods/" style="color:#0078a0;text-decoration:none;" target="_blank">RODS</a>
      </td>
      <td width="20%" align="center" valign="top" style="padding:6px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;">
        <a href="https://hatteras-island.com/reels/" style="color:#0078a0;text-decoration:none;" target="_blank">REELS</a>
      </td>
      <td width="20%" align="center" valign="top" style="padding:6px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;">
        <a href="https://hatteras-island.com/tools/" style="color:#0078a0;text-decoration:none;" target="_blank">TOOLS</a>
      </td>
      <td width="20%" align="center" valign="top" style="padding:6px 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;">
        <a href="https://hatteras-island.com/fishing-accessories/" style="color:#0078a0;text-decoration:none;" target="_blank">GEAR</a>
      </td>
    </tr>
  </table>


  <p style="font-size:12px;color:#777;margin-top:20px;">
    Questions? Email <a href="mailto:info@hatteras-island.com" style="color:#0078a0;">info@hatteras-island.com</a><br>
    You're receiving this because you opted in at Frank & Fran's.<br>
    <a href="https://hatteras-island.com/fresh-bait-alert-sign-up/">Unsubscribe</a>
  </p>
</div>
`;


    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

   const useCurrentSubject = req.body.useCurrentSubject === 'on';
const customSubject = (req.body.customSubject || '').trim();

const subjectLine = useCurrentSubject || !customSubject
  ? "Frank & Fran's Fresh Bait Alert"
  : customSubject;

await transporter.sendMail({
  from: {
    name: "Frank & Fran's Bait & Tackle",
    address: process.env.MAIL_FROM
  },
  bcc: emails,
  subject: subjectLine,
  html,
  attachments: [{ filename: 'logo.png', path: logoPath, cid: 'logo' }]
});


    res.send(`Email sent to ${emails.length} recipients`);
  } catch (e) {
    console.error(e);
    res.status(500).send('Failed');
  }
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
