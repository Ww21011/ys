const doctors = [
    {
        id: 1,
        name: '孙志军',
        title: '主任医师',
        department: '心血管内科',
        avatar: 'images/1.png',
        tags: ['滑翔院区', '南湖院区'],
        specialty: '复杂疑难心血管疾病诊疗。心脏瓣膜病、经导管主动脉瓣置换术、经导管二尖瓣修复、经导管三尖瓣修复、冠心病介入治疗、射频消融及起搏器植入等技术。',
        intro: '教授，博士，博士生导师，中国医科大学附属盛京医院内科教研室副主任、心血管内科主任。中国医师协会心力衰竭专业委员会常务委员、中华医学会心血管分会心衰学组委员、中国医师协会心血管分会心衰学组委员、中华心电生理与起搏分会中青年工作委员会委员、国家心血管病专家委员会心力衰竭专业委员会委员、辽宁省医学会心血管分会副主任委员、辽宁省医学会心血管分会心衰学组副组长、辽宁省医学会心电生理与起搏分会常务委员、辽宁省预防医学会心血管疾病预防与控制专委会副主任委员。《2024中国心力衰竭诊断与治疗指南》撰写者之一，《中华心力衰竭与心肌病杂志》、《EHJ心衰与心肌病杂志》中文版、《中国医科大学学报》、《辽宁药物与临床》等杂志编委。',
        schedules: [
            { time: '周二上午', location: '门诊楼三楼专家1诊室', campus: '滑翔院区' },
            { time: '周四上午', location: 'B座4楼专家9诊室', campus: '南湖院区' }
        ]
    },
    {
        id: 2,
        name: '万继业',
        title: '副主任医师',
        department: '心血管内科',
        avatar: 'images/2.png',
        codeImg: 'images/wjy_code.png',
        tags: ['沈北院区'],
        specialty: '经导管主动脉瓣膜置换手术、经导管二尖瓣缘对缘修复手术、经导管三尖瓣修复、经皮左心耳封堵手术及慢性闭塞性冠状动脉病变介入治疗。',
        intro: '中国医科大学附属盛京医院心血管内科副教授、副主任医师。长期从事冠心病及结构性心脏病介入治疗，盛京医院心脏瓣膜疾病亚专科负责人。擅长慢性闭塞性冠状动脉病变介入治疗、擅长经导管主动脉瓣膜置换手术、经导管二尖瓣缘对缘修复手术及经皮左心耳封堵手术。WATCHMAN全球带教专家、Venus瓣膜全国带教专家。',
        schedules: [
            { time: '周一、周四上午', location: '门急诊楼2楼心内科12诊室', campus: '沈北院区' }
        ]
    },
    {
        id: 3,
        name: '王传合',
        title: '副主任医师',
        department: '心血管内科',
        avatar: 'images/3.png',
        codeImg: 'images/wch_code.png',
        tags: ['滑翔院区'],
        specialty: '心脏瓣膜病的介入治疗，经导管主动脉瓣膜置换手术、经导管二尖瓣缘对缘修复手术、复杂冠心病介入治疗，主要研究方向急性心梗后心衰，慢性心力衰竭的临床流行病学及基础研究。',
        intro: '中国医科大学附属盛京医院副教授、副主任医师，硕士研究生导师。中国心力衰竭全程管理中心专家委员会委员，辽宁省红十字基金会心血管介入诊疗专委会常务委员，辽宁省细胞生物学学会心力衰竭委员会秘书、委员，辽宁省细胞生物学学会心血管疾病医工融合专业委员会委员，Cardiology Plus 青年编委。主持辽宁省科技厅课题1项，沈阳市科技厅课题1项，参与省市课题多项，发表中英文论文数十余篇。长期从事心血管疾病的诊断及治疗工作。',
        schedules: [
            { time: '周三全天', location: '门诊楼3楼心内一四诊室', campus: '滑翔院区' }
        ]
    },
    {
        id: 4,
        name: '张坡',
        title: '副主任医师',
        department: '心血管内科',
        avatar: 'images/4.png',
        codeImg: 'images/zp_code.jpg',
        tags: ['南湖院区'],
        specialty: '先天性心脏病、瓣膜性心脏病、肺动脉栓塞、肺动脉高压的诊断与介入治疗及心房颤动的左心耳封堵治疗及主动脉瓣狭窄的经皮瓣膜植入治疗。',
        intro: '中国医科大学附属盛京医院副主任医师、副教授。中国医科大学、大连医科大学硕士研究生导师。中华医学会心血管病学分会冠脉腔内学组委员、中国医师协会肺血管专业委员会委员、中国医师协会心脏重症专业委员会血栓与肺血管病学组委员、中国医师协会呼吸医师分会肺栓塞与肺血管病工作委员会委员、中国医师协会心力衰竭专业委员会青年委员。长期从事先天性心脏病、瓣膜性心脏病、肺动脉栓塞、肺动脉高压的诊断与介入治疗及心房颤动的左心耳封堵治疗及主动脉瓣狭窄的经皮瓣膜植入治疗。手术患者最小生后6个月，体重5kg，最大患者大于80岁，发表学术论文30余篇，主持辽宁省自然科学基金2项，参与国家自然科学基金4项，副主编专著1部，参编专著12部，获重庆市科技进步一等奖一项，辽宁省医疗成果二等奖一项。',
        schedules: [
            { time: '周二全天', location: 'A座5楼11诊室', campus: '南湖院区' }
        ]
    },
    {
        id: 5,
        name: '武佳科',
        title: '主治医师',
        department: '心血管内科',
        avatar: 'images/5.png',
        codeImg: 'images/wjk_code.png',
        tags: ['沈北院区'],
        specialty: '高血压、冠心病、心律失常、心力衰竭及心脏急危重症诊治，掌握复杂冠心病及心脏瓣膜病介入手术治疗。',
        intro: '讲师，主治医师；长期从事高血压、冠心病、心律失常、心力衰竭及心脏急危重症诊治，掌握复杂冠心病及心脏瓣膜病介入手术治疗；曾获辽宁省优秀毕业生，盛京医院五四荣誉奖章，科室服务明星等多项称号；参与多项省级及国家级课题项目，以第一作者及共同作者发表中文核心期刊及SCI论文10余篇，现任中国抗癌协会会员，美国心脏学会（ACC）成员。',
        schedules: [
            { time: '周二全天', location: '1号楼2楼A12诊室', campus: '沈北院区' }
        ]
    }
];

function renderList() {
    const listContainer = document.getElementById('doctor-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    doctors.forEach(doc => {
        const docEl = document.createElement('div');
        docEl.className = 'doctor-item';
        docEl.onclick = () => window.location.href = `detail.html?id=${doc.id}`;
        
        docEl.innerHTML = `
            <img src="${doc.avatar}" class="list-avatar">
            <div class="list-info">
                <div class="list-name-title">
                    <span class="list-name">${doc.name}</span>
                    <span class="list-title">${doc.title}</span>
                </div>
                <div class="list-dept">${doc.department}</div>
                <div class="list-specialty">擅长：${doc.specialty}</div>
            </div>
        `;
        listContainer.appendChild(docEl);
    });
}

function showDetail(id) {
    const doc = doctors.find(d => d.id === id);
    if(!doc) return;
    
    document.getElementById('detail-avatar').src = doc.avatar;
    document.getElementById('detail-name').innerText = doc.name;
    document.getElementById('detail-title-dept').innerText = `${doc.title} ${doc.department}`;
    document.getElementById('detail-code-img').src = doc.codeImg;
    const tagsContainer = document.getElementById('detail-tags');
    tagsContainer.innerHTML = doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    const scheduleContainer = document.getElementById('detail-schedule');
    scheduleContainer.innerHTML = doc.schedules.map(sch => `
        <div class="schedule-item">
            <div class="sch-time">${sch.time} <span>(${sch.campus})</span></div>
            <div class="sch-loc">${sch.location}</div>
        </div>
    `).join('');
    
    document.getElementById('detail-specialty').innerText = doc.specialty;
    document.getElementById('detail-intro').innerText = doc.intro;
}

document.addEventListener('DOMContentLoaded', () => {
    renderList();
});