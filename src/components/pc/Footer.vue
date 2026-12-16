<template>
    <el-card class="footer" shadow="never">
        <div class="footer-container">
            <span>{{$t('footer.authors')}}{{authorMessage}}</span>
            <br>
            <span>{{$t('footer.contributors')}}{{contributorMessage}}</span>
            <br>
            <span>{{$t('footer.license')}}</span>
            <br>
            <el-row style="margin: 10px 0">
                <el-col :span="24">
                    <span>{{$t('footer.followUs')}}</span>
                    <el-link :href="PROJECT_REPO_URL" aria-label="GitHub">
                        <i class="iconfont el-icon-abgithub" aria-hidden="true"></i>
                    </el-link>
                    <GithubButtons />
                </el-col>
            </el-row>
        </div>
    </el-card>
</template>

<script>
    import ContributorInfoMixin from '@/mixins/contributor-info'
    import {PROJECT_REPO_URL} from '@/utils/urls'
    import GithubButtons from '../GithubButtons.vue'

    export default {
        name: "Footer",
        mixins: [ContributorInfoMixin],
        components: {
            GithubButtons
        },
        data() {
            return {
                PROJECT_REPO_URL
            }
        }
    }
</script>

<style lang="scss" scoped>
@use '../../styles/variables' as *;

.footer-container {
    margin: 30px 50px;
    text-align: left;
    font-style: italic;
    color: $ahoy-text-color;
}

.footer {
    background-color: $ahoy-footer-background-color;
    border: 0;
    border-radius: 0;
    width: 100%;
    margin-top: 30px;
    margin-left: 0;
    position: relative;
    bottom: 0;
}
</style>
